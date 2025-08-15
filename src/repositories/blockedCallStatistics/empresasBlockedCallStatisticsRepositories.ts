import { ApiEndpoints } from "@/constants/apiEndpoints";
import axios from "../../lib/axiosInstance";
import { EmpresasBlockedCallStatisticsModel } from "@/models/blocked_call_statistics_models/empresasBlockedCallStatisticsModels";

export class EmpresasBlockedCallStatisticsRepository {

    static async getEmpresasBlockedCallStatisticsApiRequest(): Promise<{ success: boolean; data?: EmpresasBlockedCallStatisticsModel; error?: string }> {
        try {
            const response = await axios.get<EmpresasBlockedCallStatisticsModel>(
                `${ApiEndpoints.GETEMPRESASBLOCKEDCALLSTATISTICS}`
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
}