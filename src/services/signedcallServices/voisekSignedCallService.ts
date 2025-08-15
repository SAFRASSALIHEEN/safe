
import { AppDispatch } from "@/store";
import {
    fetchVoisekSignedCallsReportStart,fetchVoisekSignedCallsReportSuccess,fetchVoisekSignedCallsReportFailure
} from "@/store/slices/signed-calls-report/voisekSignedCallReportSlice";
import { VoisekSignedCallsReportModel } from "@/models/signedcallreport/VoisekSignedCallsReportModel";
import { toast } from "sonner";
import { VoisekSignedCallsRepository } from "@/repositories/signedcallRepositories/voisekSignedCallRepository";

export class VoisekSignedCallsService {

  static async getVoisekSignedCall(
    dispatch: AppDispatch,
    search: string,
    pages: number,
    page_size: number,
    start_date?: string,
    end_date?: string
  ): Promise<{ success: boolean; data?: VoisekSignedCallsReportModel; error?: string }> {
    dispatch(fetchVoisekSignedCallsReportStart());
    try {
      const result = await VoisekSignedCallsRepository.getVoisekSignedCallReportApiRequest(
        search, pages, page_size,start_date,end_date
      );
      if (result.success && result.data) {
        dispatch(fetchVoisekSignedCallsReportSuccess(result.data));
      } else {
        let errorMessage = result.error || "Failed to fetch call report.";
        dispatch(fetchVoisekSignedCallsReportFailure(errorMessage));
        toast.error(errorMessage);
      }
      return result;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || "Unknown error occurred";
      dispatch(fetchVoisekSignedCallsReportFailure(errorMessage));
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    }
  }
}
