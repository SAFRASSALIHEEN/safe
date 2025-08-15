import { voisekJohnDoeAuditTrailModel } from "@/models/audit_trails/voisekJohnDoeAuditTrailModel";
import { VoisekJohnDoeAuditTrailRepository } from "@/repositories/auditTrailRepositories/voisekJohnDoeAuditTrailRepository";
import { AppDispatch } from "@/store";
import { fetchVoisekJohnDoeAuditTrailFailure, fetchVoisekJohnDoeAuditTrailStart, fetchVoisekJohnDoeAuditTrailSuccess } from "@/store/slices/audit-trail/voisekJohnDoeAuditTrailSlice";
import { toast } from "sonner";

export class VoisekJohnDoeAuditTrailService {

    static async getJohnDoeAuditTrail(
        dispatch: AppDispatch,
        start_date: string,
        end_date: string,
        johndoe_phone_number: string,
        positive_search: string,
        positive_sort: string,
        positive_page: number,
        positive_page_size: number,
        negative_sort: string,
        negative_page: number,
        negative_page_size: number,
        signed_call_search: string,
        signed_call_sort: string,
        signed_call_page: number,
        signed_call_page_size: number

    ): Promise<{ success: boolean; data?: voisekJohnDoeAuditTrailModel; error?: string }> {

        dispatch(fetchVoisekJohnDoeAuditTrailStart());

        try {
            const result = await VoisekJohnDoeAuditTrailRepository.getVoisekJohnDoeAuditTrailApiRequest(
                start_date,
                end_date,
                johndoe_phone_number,
                positive_search,
                positive_sort,
                positive_page,
                positive_page_size,
                negative_sort,
                negative_page,
                negative_page_size,
                signed_call_search,
                signed_call_sort,
                signed_call_page,
                signed_call_page_size,
            )

            if (result.success && result.data) {
                dispatch(fetchVoisekJohnDoeAuditTrailSuccess(result.data));
            } else {
                let errorMessage = result.error || "Failed to fetch audit trail";
                dispatch(fetchVoisekJohnDoeAuditTrailFailure(errorMessage));
                toast.error(errorMessage);
                console.log("An error occurred:", errorMessage);
            }
            return result;
        } catch (error: any) {
            const errorMessage = error.response?.data?.message || error.message || "Unknown error occurred";
            dispatch(fetchVoisekJohnDoeAuditTrailFailure(errorMessage));
            toast.error(errorMessage);
            return { success: false, error: errorMessage };
        }
    }
}