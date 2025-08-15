import { VoisekDashboardModel } from "@/models/dashboard_models/voisekDashboardModel";
import { VoisekDashboardRepository } from "@/repositories/dashboardRepositories/voisekDashboardRepository";
import { AppDispatch } from "@/store";
import { fetchDashboardFailure, fetchDashboardStart, fetchDashboardSuccess } from "@/store/slices/dashboard/voisekDashboardSlice";
import { toast } from "sonner";

export class VoisekDashboardService {

    static async getDashboard(
        dispatch: AppDispatch,
        timeRange:string,
        
      ): Promise<{ success: boolean; data?: VoisekDashboardModel; error?: string }> {
    
        dispatch(fetchDashboardStart());
    
        try {
          const result = await VoisekDashboardRepository.getDashboardApiRequest(timeRange)
    
          if (result.success && result.data) {
            dispatch(fetchDashboardSuccess(result.data));
          } else {
            let errorMessage = result.error || "Failed to fetch dashboard ";
            dispatch(fetchDashboardFailure(errorMessage));
            toast.error(errorMessage);
            console.log("An error occurred:", errorMessage);
          }
          return result;
        } catch (error: any) {
          const errorMessage = error.response?.data?.message || error.message || "Unknown error occurred";
          dispatch(fetchDashboardFailure(errorMessage));
          toast.error(errorMessage);
          return { success: false, error: errorMessage };
        }
      }
}