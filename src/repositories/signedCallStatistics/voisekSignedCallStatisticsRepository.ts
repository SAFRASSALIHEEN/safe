import { ApiEndpoints } from "@/constants/apiEndpoints";
import axios from "../../lib/axiosInstance";
import { VoisekSignedCallStatisticsModel } from "@/models/signed_call_statistics_models/voisekSignedCallStatisticsModels";

export class VoisekSignedCallStatisticsRepository {

    static async getVoisekSignedCallStatisticsApiRequest(): Promise<{ success: boolean; data?: VoisekSignedCallStatisticsModel; error?: string }> {
        try {
            const response = await axios.get<VoisekSignedCallStatisticsModel>(
                `${ApiEndpoints.GETSIGNEDCALLSTATISTICSREPORT}`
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