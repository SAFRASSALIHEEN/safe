import { ApiEndpoints } from "@/constants/apiEndpoints";
import axios from "../../lib/axiosInstance";
import { EmpresasCallReportModel } from "@/models/signedcallreport/empresasCallReportModel";

export class EmpresasCallRepository {
    static async getEmpresasCallReportApiRequest(
        search: string,
        sort: string,
        pages: number,
        page_size: number,
        start_date?: string,
        end_date?: string
    ): Promise<{ success: boolean; data?: EmpresasCallReportModel; error?: string }> {
        try {
            // Build query params
            const params: any = {
                source_number: search,
                sort,
                page: pages,
                limit: page_size
            };
            if (start_date) params.start_date = start_date;
            if (end_date) params.end_date = end_date;

            const response = await axios.get<EmpresasCallReportModel>(
                ApiEndpoints.GETEMPRESASSIGNEDCALLREPORT,
                { params }
            );
            if (response.status === 200) {
                return { success: true, data: response.data };
            }
            return { success: false, error: 'Unexpected API response' };
        } catch (error: any) {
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
}
