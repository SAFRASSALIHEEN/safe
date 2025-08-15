
import { AppDispatch } from "@/store";
import { toast } from "sonner";
import { EmpresasBlockedCallReportModel } from "@/models/blocked_call_report_models/empresasBlockedCallReportModel";
import { EmpresasBlockedCallsRepository } from "@/repositories/blockedCallReporteries/empresasBlockedCallRepository";
import { fetchEmpresasBlockedCallsReportFailure, fetchEmpresasBlockedCallsReportStart, fetchEmpresasBlockedCallsReportSuccess } from "@/store/slices/blocked-call-report/empresasBlockedCallReportSlice";

export class EmpresasBlockedCallsService {

  static async getEmpresasBlockedCall(
    dispatch: AppDispatch,
    search: string,
    pages: number,
    page_size: number,
    start_date?: string,
    end_date?: string
  ): Promise<{ success: boolean; data?: EmpresasBlockedCallReportModel; error?: string }> {
    dispatch(fetchEmpresasBlockedCallsReportStart());
    try {
      const result = await EmpresasBlockedCallsRepository.getEmpresasBlockedCallReportApiRequest(
        search, pages, page_size,start_date,end_date
      );
      if (result.success && result.data) {
        dispatch(fetchEmpresasBlockedCallsReportSuccess(result.data));
      } else {
        let errorMessage = result.error || "Failed to fetch call report.";
        dispatch(fetchEmpresasBlockedCallsReportFailure(errorMessage));
        toast.error(errorMessage);
      }
      return result;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || "Unknown error occurred";
      dispatch(fetchEmpresasBlockedCallsReportFailure(errorMessage));
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    }
  }
}