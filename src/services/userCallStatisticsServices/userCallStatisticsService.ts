import { empresasUserCallStatisticsModel } from "@/models/user_call_statistics_models/userCallStatisticsModel";
import { EmpresasUserCallStatisticsRepository } from "@/repositories/userCallStatisticsRepositories/empresasCallStatisticsRepository";
import { AppDispatch } from "@/store";
import { fetchEmpresasUserCallStatisticsFailure, fetchEmpresasUserCallStatisticsStart, fetchEmpresasUserCallStatisticsSuccess } from "@/store/slices/user-call-statistics/empresasUserCallStatisticsSlice";
import { toast } from "sonner";

export class EmpresasUserCallStatisticsService {

    static async getEmpresasUserCallCallStatistics(
        dispatch: AppDispatch,
        toDate:string,
        fromDate:string
        
      ): Promise<{ success: boolean; data?: empresasUserCallStatisticsModel; error?: string }> {
    
        dispatch(fetchEmpresasUserCallStatisticsStart());
    
        try {
          const result = await EmpresasUserCallStatisticsRepository.getEmpresasUserCallStatisticsApiRequest(toDate,fromDate)

          if (result.success && result.data) {
            dispatch(fetchEmpresasUserCallStatisticsSuccess(result.data));
          } else {
            let errorMessage = result.error || "Failed to fetch Statistics";
            dispatch(fetchEmpresasUserCallStatisticsFailure(errorMessage));
            toast.error(errorMessage);
            console.log("An error occurred:", errorMessage);
          }
          return result;
        } catch (error: any) {
          const errorMessage = error.response?.data?.message || error.message || "Unknown error occurred";
          dispatch(fetchEmpresasUserCallStatisticsFailure(errorMessage));
          toast.error(errorMessage);
          return { success: false, error: errorMessage };
        }
      }
}