// services/blacklistService.ts

import { blacklistModel, BlackNumber } from "@/models/blacklist_models/blacklistModel";
import { ApiResponse, UploadData } from "@/models/blacklist_models/bulkBlacklistModel";
import { BlacklistRepository } from "@/repositories/blacklistRepositories/blacklistRepository";
import { AppDispatch } from "@/store";
import {
  createBlacklistItemStart, createBlacklistItemSuccess, createBlacklistItemFailure,
  fetchBlacklistStart, fetchBlacklistSuccess, fetchBlacklistFailure,
  updateBlacklistItemStart, updateBlacklistItemSuccess, updateBlacklistItemFailure,
  deleteBlacklistItemStart, deleteBlacklistItemSuccess, deleteBlacklistItemFailure
} from "@/store/slices/blacklist/blacklistSlice";
import { uploadNumbersFailure, uploadNumbersStart, uploadNumbersSuccess } from "@/store/slices/blacklist/bulkBlacklistSlice";
import { toast } from "sonner";

export class BlacklistService {

  static async createBlacklist(body: any,tenantID:string,
    search: string,
    sort: string,
    pages: number,
    page_size: number,
     dispatch: AppDispatch) {
    dispatch(createBlacklistItemStart());

    try {
      const response = await BlacklistRepository.createBlacklistApiRequest(body);

      if (response.success) {
        toast.success("Blacklist created successfully");
        
        dispatch(createBlacklistItemSuccess());
       
        await BlacklistService.getBlacklist(dispatch,tenantID, search, sort, pages, page_size); 
      } else {
        let errorMessage = response.error || "An unexpected error occurred.";
        dispatch(createBlacklistItemFailure(errorMessage));
        toast.error(errorMessage);
        console.log("An error occurred:", errorMessage);
      }
      return response;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || "Unknown error occurred";
      dispatch(createBlacklistItemFailure(errorMessage));
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    }
  }


  static async getBlacklist(
    dispatch: AppDispatch,
    tenantID:string,
    search: string,
    sort: string,
    pages: number,
    page_size: number
  ): Promise<{ success: boolean; data?: blacklistModel; error?: string }> {

    dispatch(fetchBlacklistStart());

    try {
      const result = await BlacklistRepository.getBlacklistApiRequest(
        tenantID,search, sort, pages, page_size
      );

      if (result.success && result.data) {
        dispatch(fetchBlacklistSuccess(result.data));
      } else {
        let errorMessage = result.error || "Failed to fetch blacklist entries.";
        dispatch(fetchBlacklistFailure(errorMessage));
        toast.error(errorMessage);
        console.log("An error occurred:", errorMessage);
      }
      return result;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || "Unknown error occurred";
      dispatch(fetchBlacklistFailure(errorMessage));
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    }
  }

  static async updateBlacklist(body: any, blackNumberId: number, dispatch: AppDispatch,tenantID:string,
    search: string,
    sort: string,
    pages: number,
    page_size: number,): Promise<{ success: boolean; data?: any; error?: string }> {
    dispatch(updateBlacklistItemStart());
    try {
      const response = await BlacklistRepository.updateBlacklistApiRequest(body, blackNumberId);

      if (response.success) {
        toast.success("Blacklist updated successfully");
       
        dispatch(updateBlacklistItemSuccess());
        
        await BlacklistService.getBlacklist(dispatch,tenantID, search, sort, pages, page_size);  
      } else {
        let errorMessage =  "Failed to update blacklist entry.";

        if(response.error ==="Update failed. An entry with this tenant_id and phone_number already exists."){
          errorMessage = "Phone number already exists";
        }

        dispatch(updateBlacklistItemFailure(errorMessage));
        toast.error(errorMessage);
        console.log("An error occurred:", errorMessage);
      }
      return response;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || "Unknown error occurred during update";
      dispatch(updateBlacklistItemFailure(errorMessage));
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    }
  }

  static async deleteBlacklist(blackNumberId: number, dispatch: AppDispatch,tenantID:string,
    search: string,
    sort: string,
    pages: number,
    page_size: number,): Promise<{ success: boolean; data?: any; error?: string }> {
    dispatch(deleteBlacklistItemStart());
    try {
      const response = await BlacklistRepository.deleteBlacklistApiRequest(blackNumberId);

      if (response.success) {
        toast.success("Blacklist deleted successfully");
        // Dispatch with the ID, as this slice reducer still expects it for optimistic removal
        dispatch(deleteBlacklistItemSuccess(blackNumberId));
        await BlacklistService.getBlacklist(dispatch,tenantID, search, sort, pages, page_size);  // Re-fetch the list to update UI
      } else {
        let errorMessage = response.error || "Failed to delete blacklist entry.";
        dispatch(deleteBlacklistItemFailure(errorMessage));
        toast.error(errorMessage);
        console.log("An error occurred:", errorMessage);
      }
      return response;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || "Unknown error occurred during delete";
      dispatch(deleteBlacklistItemFailure(errorMessage));
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    }
  }
  
  static async createBulkBlacklist(
    body: UploadData,
    dispatch: AppDispatch,
    search: string,
    sort: string,
    pages: number,
    page_size: number,
  ): Promise<{ success: boolean; data?: ApiResponse; error?: string }> {
    dispatch(uploadNumbersStart()); // Dispatch the start action
    try {
      const response = await BlacklistRepository.createBulkBlacklistApiRequest(body);

      if (response.success) {
        const apiResponseData = response.data as ApiResponse; // Cast for type safety

        if (apiResponseData && apiResponseData.errors && apiResponseData.errors.length > 0) {
          // Partial success scenario (API returned 200, but with errors array)
          const errorMessage = `Upload completed with ${apiResponseData.inserted} entries, but ${apiResponseData.errors.length} errors occurred.`;
          dispatch(uploadNumbersFailure(errorMessage)); // Treat as a failure for Redux state
          toast.error(errorMessage); // Show a warning toast
          console.log("Upload completed with errors:", apiResponseData.errors);
        } else {
          // Full success scenario (API returned 200, and errors array is empty)
          toast.success("Numbers uploaded successfully!");
          dispatch(uploadNumbersSuccess(apiResponseData)); 
          await BlacklistService.getBlacklist(dispatch,body.id, search, sort, pages, page_size);  // Dispatch success with the API response data
        }

      } else {
        // Complete failure (e.g., network error, server returned non-200, or parsed error)
        const errorMessage = response.error || "Failed to upload numbers due to an unknown reason.";
        
        console.log(errorMessage);
        
        dispatch(uploadNumbersFailure(errorMessage)); // Dispatch failure for all other errors
        toast.error("Error message while upload blaclist from .csv"); // Show an error toast
        
      }
      return response;
    } catch (error: any) {
      // Catch any unexpected errors that might occur outside the repository call
      const errorMessage = error.message || "An unexpected error occurred in the upload service.";
      dispatch(uploadNumbersFailure(errorMessage)); // Dispatch failure for any uncaught exceptions
      toast.error("error message while upload blaclist from .csv");
      console.log("Unexpected error in service layer:", error);
      return { success: false, error: errorMessage };
    }
  }
  
  static async getBulkBlacklistDownload(): Promise<{ success: boolean; error?: string }> {


    try {
      const result = await BlacklistRepository.getBulkBlacklistDownloadApiRequest();

      if (result.success && result.data) {
        const blob = new Blob([result.data], { type: 'text/csv' });
          const url = window.URL.createObjectURL(blob);
          const link = document.createElement('a');
    
          link.href = url;
          link.setAttribute('download', 'bulk-blacklist-template.csv'); // Use the filename from the Content-Disposition header if available, or a default
    
          document.body.appendChild(link);
          link.click();
    
          document.body.removeChild(link);
          window.URL.revokeObjectURL(url);
      } else {
        let errorMessage = result.error || "Error downloading CSV";
        toast.error(errorMessage);
        console.log("An error occurred:", errorMessage);
      }
      return result;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || "Unknown error occurred";
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    }
  }



}