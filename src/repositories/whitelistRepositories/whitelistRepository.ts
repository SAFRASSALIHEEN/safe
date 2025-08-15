import { ApiEndpoints } from "@/constants/apiEndpoints";
import axios from "../../lib/axiosInstance";
import { VoisekWhitelistModel } from "@/models/whitelist_models/voisekWhitelistModel";

export class WhitelistRepository {

    static async createWhitelistApiRequest(body: any): Promise<{ success: boolean; data?: any; error?: string }> {
        try {
            const response = await axios.post(
                ApiEndpoints.CREATEWHITELIST,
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


    static async getWhitelistApiRequest(tenantID:string,
        search: string,
        sort: string,
        pages: number,
        page_size: number
    ): Promise<{ success: boolean; data?: VoisekWhitelistModel; error?: string }> {
        try {

            
            const response = await axios.get<VoisekWhitelistModel>(
                `${ApiEndpoints.GETWHITELIST}${tenantID}?search=${search}&sort=${sort}&page=${pages}&page_size=${page_size}`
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

    static async updateWhitelistApiRequest(body: any, blackNumberId: number): Promise<{ success: boolean; data?: any; error?: string }> {
        try {
            const response = await axios.put(
                `${ApiEndpoints.UPDATEWHITELIST}${blackNumberId}`,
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

    static async deleteWhitelistApiRequest(blackNumberId: number): Promise<{ success: boolean; data?: any; error?: string }> {
        try {
            const response = await axios.delete(
                `${ApiEndpoints.DELETEWHITELIST}${blackNumberId}`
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

}