// services/blacklistService.ts

import { blacklistModel, BlackNumber } from "@/models/blacklist_models/blacklistModel";
import { VoisekWhitelistModel } from "@/models/whitelist_models/voisekWhitelistModel";

import { BlacklistRepository } from "@/repositories/blacklistRepositories/blacklistRepository";
import { WhitelistRepository } from "@/repositories/whitelistRepositories/whitelistRepository";
import { AppDispatch } from "@/store";
import { createWhitelistItemFailure, createWhitelistItemStart, createWhitelistItemSuccess, deleteWhitelistItemFailure, deleteWhitelistItemStart, deleteWhitelistItemSuccess, fetchWhitelistFailure, fetchWhitelistStart, fetchWhitelistSuccess, updateWhitelistItemFailure, updateWhitelistItemStart, updateWhitelistItemSuccess } from "@/store/slices/whitelist/whitelistSlice";
import { toast } from "sonner";

export class WhitelistService {

  static async createWhitelist(body: any,tenantID:string,
    search: string,
    sort: string,
    pages: number,
    page_size: number,
     dispatch: AppDispatch) {
    dispatch(createWhitelistItemStart());

    try {
      const response = await WhitelistRepository.createWhitelistApiRequest(body);

      if (response.success) {
        toast.success("Blacklist created successfully");
        
        dispatch(createWhitelistItemSuccess());
       
        await WhitelistService.getWhitelist(dispatch,tenantID, search, sort, pages, page_size); 
      } else {
        let errorMessage = response.error || "An unexpected error occurred.";
        dispatch(createWhitelistItemFailure(errorMessage));
        toast.error(errorMessage);
        console.log("An error occurred:", errorMessage);
      }
      return response;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || "Unknown error occurred";
      dispatch(createWhitelistItemFailure(errorMessage));
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    }
  }


  static async getWhitelist(
    dispatch: AppDispatch,
    tenantID:string,
    search: string,
    sort: string,
    pages: number,
    page_size: number
  ): Promise<{ success: boolean; data?: VoisekWhitelistModel; error?: string }> {

    dispatch(fetchWhitelistStart());

    try {
      const result = await WhitelistRepository.getWhitelistApiRequest(
        tenantID,search, sort, pages, page_size
      );

      if (result.success && result.data) {
        dispatch(fetchWhitelistSuccess(result.data));
      } else {
        let errorMessage = result.error || "Failed to fetch blacklist entries.";
        dispatch(fetchWhitelistFailure(errorMessage));
        toast.error(errorMessage);
        console.log("An error occurred:", errorMessage);
      }
      return result;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || "Unknown error occurred";
      dispatch(fetchWhitelistFailure(errorMessage));
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    }
  }



  static async updateWhitelist(body: any, blackNumberId: number, dispatch: AppDispatch,tenantID:string,
    search: string,
    sort: string,
    pages: number,
    page_size: number,): Promise<{ success: boolean; data?: any; error?: string }> {
    dispatch(updateWhitelistItemStart());
    try {
      const response = await BlacklistRepository.updateBlacklistApiRequest(body, blackNumberId);

      if (response.success) {
        toast.success("Blacklist updated successfully");
       
        dispatch(updateWhitelistItemSuccess());
        
        await WhitelistService.getWhitelist(dispatch,tenantID, search, sort, pages, page_size);  
      } else {
        let errorMessage =  "Failed to update blacklist entry.";

        if(response.error ==="Update failed. An entry with this tenant_id and phone_number already exists."){
          errorMessage = "Phone number already exists";
        }

        dispatch(updateWhitelistItemFailure(errorMessage));
        toast.error(errorMessage);
        console.log("An error occurred:", errorMessage);
      }
      return response;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || "Unknown error occurred during update";
      dispatch(updateWhitelistItemFailure(errorMessage));
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    }
  }



  static async deleteWhitelist(blackNumberId: number, dispatch: AppDispatch,tenantID:string,
    search: string,
    sort: string,
    pages: number,
    page_size: number,): Promise<{ success: boolean; data?: any; error?: string }> {
    dispatch(deleteWhitelistItemStart());
    try {
      const response = await BlacklistRepository.deleteBlacklistApiRequest(blackNumberId);

      if (response.success) {
        toast.success("Blacklist deleted successfully");
        // Dispatch with the ID, as this slice reducer still expects it for optimistic removal
        dispatch(deleteWhitelistItemSuccess(blackNumberId));
        await WhitelistService.getWhitelist(dispatch,tenantID, search, sort, pages, page_size);  // Re-fetch the list to update UI
      } else {
        let errorMessage = response.error || "Failed to delete blacklist entry.";
        dispatch(deleteWhitelistItemFailure(errorMessage));
        toast.error(errorMessage);
        console.log("An error occurred:", errorMessage);
      }
      return response;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || "Unknown error occurred during delete";
      dispatch(deleteWhitelistItemFailure(errorMessage));
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    }
  }
}