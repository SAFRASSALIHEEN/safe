import { voisekJohnDoeStatisticsModel } from "@/models/john_does_statistics_models/voisekJohnDoeStatisticsModel";
import { VoisekJohnDoeStatisticsRepository } from "@/repositories/johnDoeStatisticsRepositories/voisekJohnDoeStatisticsRepository";
import { AppDispatch } from "@/store";
import { fetchVoisekJohnDoeStatisticsFailure, fetchVoisekJohnDoeStatisticsStart, fetchVoisekJohnDoeStatisticsSuccess } from "@/store/slices/john-doe-statistics/voisekJohnDoeStaticsSlice";
import { toast } from "sonner";

export class VoisekJohnDoeStatisticsService {

    static async getVoisekJohnDoeCallStatistics(
        dispatch: AppDispatch,
        toDate:string,
        fromDate:string
        
      ): Promise<{ success: boolean; data?: voisekJohnDoeStatisticsModel; error?: string }> {
    
        dispatch(fetchVoisekJohnDoeStatisticsStart());
    
        try {
          const result = await VoisekJohnDoeStatisticsRepository.getVoisekJohnDoeStatisticsApiRequest(toDate,fromDate)
    
          if (result.success && result.data) {
            dispatch(fetchVoisekJohnDoeStatisticsSuccess(result.data));
          } else {
            let errorMessage = result.error || "Failed to fetch Statistics";
            dispatch(fetchVoisekJohnDoeStatisticsFailure(errorMessage));
            toast.error(errorMessage);
            console.log("An error occurred:", errorMessage);
          }
          return result;
        } catch (error: any) {
          const errorMessage = error.response?.data?.message || error.message || "Unknown error occurred";
          dispatch(fetchVoisekJohnDoeStatisticsFailure(errorMessage));
          toast.error(errorMessage);
          return { success: false, error: errorMessage };
        }
      }
}