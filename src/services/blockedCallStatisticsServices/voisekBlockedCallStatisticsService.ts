import { VoisekBlockedCallStatisticsModel } from "@/models/black_call_statistics_models/voisekBlackCallStatisticsModel";
import { VoisekBlockedCallStatisticsRepository } from "@/repositories/blockedCallStatistics/voisekBlockedCallStatisticsRepositories";
import { AppDispatch } from "@/store";
import { fetchVoisekBlockedCallStatisticsFailure, fetchVoisekBlockedCallStatisticsStart, fetchVoisekBlockedCallStatisticsSuccess } from "@/store/slices/block-call-statistics/voisekBlockCallStatistics";
import { toast } from "sonner";

export class VoisekBlockedCallStatisticsService {

    static async getVoisekBlockedCallStatistics(
        dispatch: AppDispatch,
        
        
      ): Promise<{ success: boolean; data?: VoisekBlockedCallStatisticsModel; error?: string }> {
    
        dispatch(fetchVoisekBlockedCallStatisticsStart());
    
        try {
          const result = await VoisekBlockedCallStatisticsRepository.getVoisekBlockedCallStatisticsApiRequest()
    
          if (result.success && result.data) {
            dispatch(fetchVoisekBlockedCallStatisticsSuccess(result.data));
          } else {
            let errorMessage = result.error || "Failed to fetch dashboard ";
            dispatch(fetchVoisekBlockedCallStatisticsFailure(errorMessage));
            toast.error(errorMessage);
            console.log("An error occurred:", errorMessage);
          }
          return result;
        } catch (error: any) {
          const errorMessage = error.response?.data?.message || error.message || "Unknown error occurred";
          dispatch(fetchVoisekBlockedCallStatisticsFailure(errorMessage));
          toast.error(errorMessage);
          return { success: false, error: errorMessage };
        }
      }
}