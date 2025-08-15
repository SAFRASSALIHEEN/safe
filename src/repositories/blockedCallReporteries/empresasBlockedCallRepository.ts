import { ApiEndpoints } from "@/constants/apiEndpoints";
import axios from "../../lib/axiosInstance";
import { EmpresasBlockedCallReportModel } from "@/models/blocked_call_report_models/empresasBlockedCallReportModel";


export class EmpresasBlockedCallsRepository {

    static async getEmpresasBlockedCallReportApiRequest(
        search: string,
        pages: number,
        page_size: number,
        start_date?: string,
        end_date?: string
    ): Promise<{ success: boolean; data?: EmpresasBlockedCallReportModel; error?: string }> {
        try {
            // Build query params
            const params: any = {
                blocked_number: search,
                page: pages,
                limit: page_size
            };
            if (start_date) params.start_date = start_date;
            if (end_date) params.end_date = end_date;

            const response = await axios.get<EmpresasBlockedCallReportModel>(
                ApiEndpoints.GETEMPRESASBLOCKEDCALLREPORT,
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