import { ApiEndpoints } from "@/constants/apiEndpoints";
import axios from "../../lib/axiosInstance";
import { voisekJohnDoeStatisticsModel } from "@/models/john_does_statistics_models/voisekJohnDoeStatisticsModel";

export class VoisekJohnDoeStatisticsRepository {

    static async getVoisekJohnDoeStatisticsApiRequest(toDate:string,fromDate:string): Promise<{ success: boolean; data?: voisekJohnDoeStatisticsModel; error?: string }> {
        try {
            
            const params: any = {
                start_date: fromDate,
                end_date: toDate,

            };

            const response = await axios.get<voisekJohnDoeStatisticsModel>(
                `${ApiEndpoints.GETJOHNDOESTATISTICSREPORT}`,
                {params}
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