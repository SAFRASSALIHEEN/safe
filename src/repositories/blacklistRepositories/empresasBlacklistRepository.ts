import { ApiEndpoints } from "@/constants/apiEndpoints";
import axios from "../../lib/axiosInstance";
import { EmpresasBlacklistModel } from "@/models/blacklist_models/empresasBlacklistModel";
import { EmpresasCallReportModel } from "@/models/signedcallreport/empresasCallReportModel";




export class EmpresasBlacklistRepository {
    
    
    static async createEmpresasBlacklistApiRequest(body: any): Promise<{ success: boolean; data?: any; error?: string }> {
        try {
            const response = await axios.post(
                ApiEndpoints.CREATEEMPRESASBLACKLIST,
                body
            );

            if (response.status === 201) {
                return { success: true, data: response.data };
            }

            return { success: false, error: 'Unexpected API response' };

        } catch (error: any) {
            if (error.response && error.response.status === 400 || error.response.status === 409) {
                return { success: false, error: error.response.data.error };
            }
            // Handle other errors (network issues, other API errors)
            let errorMessage = 'Network error occurred';
            if (error.response) {
                errorMessage = `API error: ${error.response.status} - ${error.response.data.message || 'Unknown error'}`;
            } else if (error.request) {
                errorMessage = 'No response from server';
            } else {
                errorMessage = error.message;
            }
            return { success: false, error: errorMessage };
        }
    }


    static async getEmpresasBlacklistApiRequest(tenantID:string,
        search: string,
        sort: string,
        pages: number,
        page_size: number
    ): Promise<{ success: boolean; data?: EmpresasBlacklistModel; error?: string }> {
        try {

            
            const response = await axios.get<EmpresasBlacklistModel>(
                `${ApiEndpoints.GETEMPRESASBLACKLIST}${tenantID}?search=${search}&sort=${sort}&page=${pages}&page_size=${page_size}`
            );

            if (response.status === 200) {

                console.log(response.data);


                return { success: true, data: response.data };
            }

            return { success: false, error: 'Unexpected API response' };

        } catch (error: any) {
            if (error.response && error.response.status === 400) {
                return { success: false, error: error.response.data.status };
            }
            // Handle other errors (network issues, other API errors)
            let errorMessage = 'Network error occurred';
            if (error.response) {
                errorMessage = `API error: ${error.response.status} - ${error.response.data.message || 'Unknown error'}`;
            } else if (error.request) {
                errorMessage = 'No response from server';
            } else {
                errorMessage = error.message;
            }
            return { success: false, error: errorMessage };
        }
    }

    

    static async deleteEmpresasBlacklistApiRequest(payload:any): Promise<{ success: boolean; data?: any; error?: string }> {
        console.log(payload);
        try {
            const response = await axios.delete(
                `${ApiEndpoints.DELETEEMPRESASBLACKLIST}`,
                {data:payload}
            );
            console.log(response.data);
            

            if (response.status === 200) {
                return { success: true, data: response.data };
            }

            return { success: false, error: 'Unexpected API response' };

        } catch (error: any) {
            if (error.response && error.response.status === 404) {
                return { success: false, error: error.response.data.status || 'BlackList entry not found' };
            }
            // Handle other errors (network issues, other API errors)
            let errorMessage = 'Network error occurred';
            if (error.response.data.error ==="An error occurred while processing your request"){
                return { success: false, error: error.response.data.error}
            }
            else if (error.response) {
                errorMessage = `API error: ${error.response.status} - ${error.response.data.message || 'Unknown error'}`;
            } else if (error.request) {
                errorMessage = 'No response from server';
            } else {
                errorMessage = error.message;
            }
            return { success: false, error: errorMessage };
        }
    }

    static async bulkUploadEmpresasBlacklistApiRequest(formData: FormData): Promise<{ success: boolean; data?: any; error?: string }> {
        try {
            const response = await axios.post(
                ApiEndpoints.CREATEEMPRESASBULKUPLOAD,
                formData,
                { headers: { 'Content-Type': 'multipart/form-data' } }
            );
            if (response.status === 201 || response.status === 200) {
                return { success: true, data: response.data };
            }
            // If backend returns a report in response.data even on error status, return it for UI
            if (response.data && (response.data.total !== undefined || response.data.errors)) {
                return { success: false, data: response.data, error: 'api unexpected error' };
            }
            return { success: false, error: 'api unexpected error' };
        } catch (error: any) {
            // If backend returns a report in error.response.data, return it for UI
            if (error.response && error.response.data && (error.response.data.total !== undefined || error.response.data.errors)) {
                return { success: false, data: error.response.data, error: 'api unexpected error' };
            }
            return { success: false, error: 'api unexpected error' };
        }
    }

    static async downloadEmpresasBlacklistCsvTemplateApiRequest(): Promise<{ success: boolean; blob?: Blob; error?: string }> {
        try {
            // Try without any headers (especially Accept) to avoid 406 Not Acceptable
            const response = await axios.get(ApiEndpoints.GETEMPRESASBULKBLACKLISTDOWNLOADCSV, {
                responseType: "blob"
            });
            if (response.status === 200) {
                return { success: true, blob: response.data };
            }
            return { success: false, error: "api unexpected error" };
        } catch (error: any) {
            // If backend returns a CSV error as blob, try to extract and show the error message
            if (error.response && error.response.data instanceof Blob) {
                try {
                    const text = await error.response.data.text();
                    return { success: false, error: text || "api unexpected error" };
                } catch {
                    return { success: false, error: "api unexpected error" };
                }
            }
            return { success: false, error: "api unexpected error" };
        }
    }


}