import { EmpresasSignedCallStatisticsModel } from "@/models/signed_call_statistics_models/empresasSignedCallStatisticsModels";
import { EmpresasSignedCallStatisticsRepository } from "@/repositories/signedCallStatistics/empresasSignedCallStatisticsRepository";
import { AppDispatch } from "@/store";
import { fetchEmpresasSignedCallStatisticsStart, fetchEmpresasSignedCallStatisticsSuccess ,fetchEmpresasSignedCallStatisticsFailure} from "@/store/slices/signed-call-statistics/empresasSignedCallStatisticsSlice";
import { toast } from "sonner";

export class EmpresasSignedCallStatisticsService {

    static async getEmpresasSignedCallStatistics(
        dispatch: AppDispatch,
        
        
      ): Promise<{ success: boolean; data?: EmpresasSignedCallStatisticsModel; error?: string }> {
    
        dispatch(fetchEmpresasSignedCallStatisticsStart());
    
        try {
          const result = await EmpresasSignedCallStatisticsRepository.getEmpresasSignedCallStatisticsApiRequest()
    
          if (result.success && result.data) {
            dispatch(fetchEmpresasSignedCallStatisticsSuccess(result.data));
          } else {
            let errorMessage = result.error || "Failed to fetch dashboard ";
            dispatch(fetchEmpresasSignedCallStatisticsFailure(errorMessage));
            toast.error(errorMessage);
            console.log("An error occurred:", errorMessage);
          }
          return result;
        } catch (error: any) {
          const errorMessage = error.response?.data?.message || error.message || "Unknown error occurred";
          dispatch(fetchEmpresasSignedCallStatisticsFailure(errorMessage));
          toast.error(errorMessage);
          return { success: false, error: errorMessage };
        }
      }
}