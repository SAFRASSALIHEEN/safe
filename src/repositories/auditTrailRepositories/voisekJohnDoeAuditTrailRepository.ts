import { ApiEndpoints } from "@/constants/apiEndpoints";
import axios from "../../lib/axiosInstance";
import { voisekJohnDoeAuditTrailModel } from "@/models/audit_trails/voisekJohnDoeAuditTrailModel";

export class VoisekJohnDoeAuditTrailRepository {

    static async getVoisekJohnDoeAuditTrailApiRequest(
        start_date:string,
        end_date:string,
        johndoe_phone_number:string,
        positive_search:string,
        positive_sort:string,
        positive_page:number,
        positive_page_size:number,
        negative_sort:string,
        negative_page:number,
        negative_page_size:number,
        signed_call_search:string,
        signed_call_sort:string,
        signed_call_page:number,
        signed_call_page_size:number
        
    ): Promise<{ success: boolean; data?: voisekJohnDoeAuditTrailModel; error?: string }> {
        try {

            const params: any = {
                start_date:start_date,
                end_date:end_date,
                johndoe_phone_number:johndoe_phone_number,
                positive_search:positive_search,
                positive_sort:positive_sort,
                positive_page:positive_page,
                positive_page_size:positive_page_size,
                negative_sort:negative_sort,
                negative_page:negative_page,
                negative_page_size:negative_page_size,
                signed_call_search:signed_call_search,
                signed_call_sort:signed_call_sort,
                signed_call_page:signed_call_page,
                signed_call_page_size:signed_call_page_size

            };

            const response = await axios.get<voisekJohnDoeAuditTrailModel>(
                `${ApiEndpoints.GETJOHNDOEAUDITTRAIL}`,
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