
import { AppDispatch } from "@/store";
import { toast } from "sonner";
import { VoisekBlockedCallReportModel } from "@/models/blocked_call_report_models/blockedCallReportModel";
import { VoisekBlockedCallsRepository } from "@/repositories/blockedCallReporteries/voisekBlockedCallRepository";
import { fetchVoisekBlockedCallsReportFailure, fetchVoisekBlockedCallsReportStart, fetchVoisekBLockedCallsReportSuccess } from "@/store/slices/blocked-call-report/voisekBlockedCallReportSlice";

export class VoisekBlockedCallsService {

  static async getVoisekBlockedCall(
    dispatch: AppDispatch,
    search: string,
    pages: number,
    page_size: number,
    start_date?: string,
    end_date?: string
  ): Promise<{ success: boolean; data?: VoisekBlockedCallReportModel; error?: string }> {
    dispatch(fetchVoisekBlockedCallsReportStart());
    try {
      const result = await VoisekBlockedCallsRepository.getVoisekBlockedCallReportApiRequest(
        search, pages, page_size,start_date,end_date
      );
      if (result.success && result.data) {
        dispatch(fetchVoisekBLockedCallsReportSuccess(result.data));
      } else {
        let errorMessage = result.error || "Failed to fetch call report.";
        dispatch(fetchVoisekBlockedCallsReportFailure(errorMessage));
        toast.error(errorMessage);
      }
      return result;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || "Unknown error occurred";
      dispatch(fetchVoisekBlockedCallsReportFailure(errorMessage));
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    }
  }
}
