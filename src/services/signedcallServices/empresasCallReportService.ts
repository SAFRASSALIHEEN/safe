import { EmpresasCallRepository } from "@/repositories/signedcallRepositories/empresascallRepository";
import { AppDispatch } from "@/store";
import {
  fetchCallReportStart,
  fetchCallReportSuccess,
  fetchCallReportFailure
} from "@/store/slices/signed-calls-report/empresasCallReport";
import { EmpresasCallReportModel } from "@/models/signedcallreport/empresasCallReportModel";
import { toast } from "sonner";

export class EmpresasCallReportService {
  static async getEmpresasCallReport(
    dispatch: AppDispatch,
    search: string,
    sort: string,
    pages: number,
    page_size: number
  ): Promise<{ success: boolean; data?: EmpresasCallReportModel; error?: string }> {
    dispatch(fetchCallReportStart());
    try {
      const result = await EmpresasCallRepository.getEmpresasCallReportApiRequest(
        search, sort, pages, page_size
      );
      if (result.success && result.data) {
        dispatch(fetchCallReportSuccess(result.data));
      } else {
        let errorMessage = result.error || "Failed to fetch call report.";
        dispatch(fetchCallReportFailure(errorMessage));
        toast.error(errorMessage);
      }
      return result;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || "Unknown error occurred";
      dispatch(fetchCallReportFailure(errorMessage));
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    }
  }
}
