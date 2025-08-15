import { EmpresasDashboardModel } from "@/models/dashboard_models/empresasDashboardModel";
import { AppDispatch } from "@/store";
import { fetchDashboardFailure, fetchDashboardStart, fetchDashboardSuccess } from "@/store/slices/dashboard/empresasDashboardSlice";
import { toast } from "sonner";
import { EmpresasDashboardRepository } from "@/repositories/dashboardRepositories/empresasDashboardRepository";

export class EmpresasDashboardService {

    static async getDashboard(
        dispatch: AppDispatch,
        timeRange:string,
        
      ): Promise<{ success: boolean; data?: EmpresasDashboardModel ; error?: string }> {
    
        dispatch(fetchDashboardStart());
    
        try {
          const result = await EmpresasDashboardRepository.getDashboardApiRequest(timeRange)
    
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