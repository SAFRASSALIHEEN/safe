import { ApiEndpoints } from "@/constants/apiEndpoints";
import axios from "../../lib/axiosInstance";
import { blacklistModel } from "@/models/blacklist_models/blacklistModel";
import { ApiResponse, PartialSuccessResponse, UploadData } from "@/models/blacklist_models/bulkBlacklistModel";
import axioss from 'axios';


export class BlacklistRepository {



    static async createBlacklistApiRequest(body: any): Promise<{ success: boolean; data?: any; error?: string }> {
        try {
            const response = await axios.post(
                ApiEndpoints.CREATEBLACKLIST,
                body
            );

            if (response.status === 201) {
                return { success: true, data: response.data };
            }

            return { success: false, error: 'Unexpected API response' };

        } catch (error: any) {
            if (error.response && error.response.status === 400 || error.response.status === 409) {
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


    static async getBlacklistApiRequest(tenantID: string,
        search: string,
        sort: string,
        pages: number,
        page_size: number
    ): Promise<{ success: boolean; data?: blacklistModel; error?: string }> {
        try {


            const response = await axios.get<blacklistModel>(
                `${ApiEndpoints.GETBLACKLIST}${tenantID}?search=${search}&sort=${sort}&page=${pages}&page_size=${page_size}`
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

    static async updateBlacklistApiRequest(body: any, blackNumberId: number): Promise<{ success: boolean; data?: any; error?: string }> {
        try {
            const response = await axios.put(
                `${ApiEndpoints.UPDATEBLACKLIST}${blackNumberId}`,
                body
            );

            if (response.status === 200) {
                return { success: true, data: response.data };
            }

            return { success: false, error: 'Unexpected API response' };

        } catch (error: any) {
            if (error.response && error.response.status === 400 || error.response.status === 409) {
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

    static async deleteBlacklistApiRequest(blackNumberId: number): Promise<{ success: boolean; data?: any; error?: string }> {
        try {
            const response = await axios.delete(
                `${ApiEndpoints.DELETEBLACKLIST}${blackNumberId}`
            );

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


    static async createBulkBlacklistApiRequest(
        body: UploadData // Expects an object with 'id' (string) and 'numberListFile' (File)
    ): Promise<{ success: boolean; data?: ApiResponse; error?: string }> {
        const formData = new FormData();
        formData.append('tenant_id', body.id);
        formData.append('voisek_black_lists', body.numberListFile); // Make sure 'number_list' matches your backend's expected field name

        try {
            // Use your configured axiosInstance for the POST request
            const response = await axios.post<ApiResponse>(
                ApiEndpoints.CREATEBULKBLACKLIST,
                formData // Axios automatically sets 'Content-Type: multipart/form-data'
            );

            // Your API returns a 200 OK even for partial success with errors
            if (response.status === 200) {
                return { success: true, data: response.data };
            }

            return { success: false, error: `Unexpected API response status: ${response.status}` };
        } catch (error: any) {
            if (axioss.isAxiosError(error)) {
                if (error.response) {
                    // The server responded with a status code that falls outside of 2xx
                    const errorData = error.response.data;

                    // Attempt to parse the server's error message
                    if (errorData && typeof errorData === 'object' && 'errors' in errorData) {
                        // If the server sends a 4xx/5xx with your ApiResponse structure
                        return { success: false, error: JSON.stringify((errorData as PartialSuccessResponse).errors || errorData) };
                    } else if (errorData && typeof errorData === 'object' && 'message' in errorData) {
                        // Common pattern for a generic error message from the server
                        return { success: false, error: (errorData as { message: string }).message };
                    } else {
                        // Fallback for an unknown server error response format
                        return { success: false, error: `API error: ${error.response.status} - ${JSON.stringify(errorData)}` };
                    }
                } else if (error.request) {
                    // The request was made but no response was received (e.g., network down, CORS issue)
                    return { success: false, error: 'Network error: No response from server.' };
                } else {
                    // Something happened in setting up the request that triggered an error
                    return { success: false, error: `Request setup error: ${error.message}` };
                }
            }
            // Handle any non-Axios related unexpected errors
            return { success: false, error: `An unexpected error occurred: ${error.message || error}` };
        }
    }

    static async getBulkBlacklistDownloadApiRequest(): Promise<{ success: boolean; data?:any; error?: string }> {
        try {


            const response = await axios.get(
                ApiEndpoints.GETBULKBLACKLISTDOWNLOAD,
                {
                    responseType: 'blob'
                }
            );

            if (response.status === 200) {

                console.log(response.data);
                const blob = new Blob([response.data], { type: 'text/csv' });
                const url = window.URL.createObjectURL(blob);
                const link = document.createElement('a');

                link.href = url;
                link.setAttribute('download', 'bulk-blacklist-template.csv');

                document.body.appendChild(link);
                link.click();
          
                document.body.removeChild(link);
                window.URL.revokeObjectURL(url);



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
                errorMessage = `Unknown error`;
            } else if (error.request) {
                errorMessage = 'No response from server';
            } else {
                errorMessage = error.message;
            }
            return { success: false, error: errorMessage };
        }
    }


}