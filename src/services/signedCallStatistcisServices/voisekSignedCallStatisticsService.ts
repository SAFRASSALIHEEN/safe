import { VoisekSignedCallStatisticsModel } from "@/models/signed_call_statistics_models/voisekSignedCallStatisticsModels";
import { VoisekSignedCallStatisticsRepository } from "@/repositories/signedCallStatistics/voisekSignedCallStatisticsRepository";
import { AppDispatch } from "@/store";
import { fetchVoisekSignedCallStatisticsStart, fetchVoisekSignedCallStatisticsSuccess ,fetchVoisekSignedCallStatisticsFailure} from "@/store/slices/signed-call-statistics/voisekSignedCallStatisticsSlice";
import { toast } from "sonner";

export class VoisekSignedCallStatisticsService {

    static async getVoisekSignedCallStatistics(
        dispatch: AppDispatch,
        
        
      ): Promise<{ success: boolean; data?: VoisekSignedCallStatisticsModel; error?: string }> {
    
        dispatch(fetchVoisekSignedCallStatisticsStart());
    
        try {
          const result = await VoisekSignedCallStatisticsRepository.getVoisekSignedCallStatisticsApiRequest()
    
          if (result.success && result.data) {
            dispatch(fetchVoisekSignedCallStatisticsSuccess(result.data));
          } else {
            let errorMessage = result.error || "Failed to fetch dashboard ";
            dispatch(fetchVoisekSignedCallStatisticsFailure(errorMessage));
            toast.error(errorMessage);
            console.log("An error occurred:", errorMessage);
          }
          return result;
        } catch (error: any) {
          const errorMessage = error.response?.data?.message || error.message || "Unknown error occurred";
          dispatch(fetchVoisekSignedCallStatisticsFailure(errorMessage));
          toast.error(errorMessage);
          return { success: false, error: errorMessage };
        }
      }
}