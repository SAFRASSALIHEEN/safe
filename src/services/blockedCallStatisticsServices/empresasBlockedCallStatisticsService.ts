import { EmpresasBlockedCallStatisticsModel } from "@/models/blocked_call_statistics_models/empresasBlockedCallStatisticsModels";
import { EmpresasBlockedCallStatisticsRepository } from "@/repositories/blockedCallStatistics/empresasBlockedCallStatisticsRepositories";
import { AppDispatch } from "@/store";
import { fetchEmpresasBlockedCallStatisticsStart, fetchEmpresasBlockedCallStatisticsSuccess ,fetchEmpresasBlockedCallStatisticsFailure} from "@/store/slices/blocked_call_statistics/empresasBlockedCallStatisticsSlice";
import { toast } from "sonner";

export class EmpresasBlockedCallStatisticsService {

    static async getEmpresasBlockedCallStatistics(
        dispatch: AppDispatch,
        
        
      ): Promise<{ success: boolean; data?: EmpresasBlockedCallStatisticsModel; error?: string }> {
    
        dispatch(fetchEmpresasBlockedCallStatisticsStart());
    
        try {
          const result = await EmpresasBlockedCallStatisticsRepository.getEmpresasBlockedCallStatisticsApiRequest()
    
          if (result.success && result.data) {
            dispatch(fetchEmpresasBlockedCallStatisticsSuccess(result.data));
          } else {
            let errorMessage = result.error || "Failed to fetch dashboard ";
            dispatch(fetchEmpresasBlockedCallStatisticsFailure(errorMessage));
            toast.error(errorMessage);
            console.log("An error occurred:", errorMessage);
          }
          return result;
        } catch (error: any) {
          const errorMessage = error.response?.data?.message || error.message || "Unknown error occurred";
          dispatch(fetchEmpresasBlockedCallStatisticsFailure(errorMessage));
          toast.error(errorMessage);
          return { success: false, error: errorMessage };
        }
      }
}