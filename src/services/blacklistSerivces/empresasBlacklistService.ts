// services/blacklistService.ts

import { EmpresasBlacklistModel } from "@/models/blacklist_models/empresasBlacklistModel";
import { BlacklistRepository } from "@/repositories/blacklistRepositories/blacklistRepository";
import { EmpresasBlacklistRepository } from "@/repositories/blacklistRepositories/empresasBlacklistRepository";
import { AppDispatch } from "@/store";
import {
    createBlacklistItemStart, createBlacklistItemSuccess, createBlacklistItemFailure,
    fetchBlacklistStart, fetchBlacklistSuccess, fetchBlacklistFailure,
    updateBlacklistItemStart, updateBlacklistItemSuccess, updateBlacklistItemFailure,
    deleteBlacklistItemStart, deleteBlacklistItemSuccess, deleteBlacklistItemFailure
} from "@/store/slices/blacklist/empresasBlacklist";
import { toast } from "sonner";

export class EmpresasBlacklistService {

    static async createEmpresasBlacklist(body: any, tenantID: string,
        search: string,
        sort: string,
        pages: number,
        page_size: number,
        dispatch: AppDispatch) {
        dispatch(createBlacklistItemStart());

        try {
            const response = await EmpresasBlacklistRepository.createEmpresasBlacklistApiRequest(body);

            if (response.success) {
                toast.success("Blacklist created successfully");

                dispatch(createBlacklistItemSuccess());

                await EmpresasBlacklistService.getEmpresasBlacklist(dispatch, tenantID, search, sort, pages, page_size);
            } else {
                let errorMessage = "Failed to create blacklist entry.";
                dispatch(createBlacklistItemFailure(errorMessage));
                console.log("An error occurred:", errorMessage);

                if (response.error === "This number is already blacklisted for this Tenant") {
                    errorMessage = "Phone number already exists";
                }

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


    static async getEmpresasBlacklist(
        dispatch: AppDispatch,
        tenantID: string,
        search: string,
        sort: string,
        pages: number,
        page_size: number
    ): Promise<{ success: boolean; data?: EmpresasBlacklistModel; error?: string }> {

        dispatch(fetchBlacklistStart());

        try {
            const result = await EmpresasBlacklistRepository.getEmpresasBlacklistApiRequest(
                tenantID, search, sort, pages, page_size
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



    static async deleteEmpresasBlacklist(payload: any, black_number_id: number, dispatch: AppDispatch, tenantID: string,
        search: string,
        sort: string,
        pages: number,
        page_size: number,): Promise<{ success: boolean; data?: any; error?: string }> {
        dispatch(deleteBlacklistItemStart());
        
        
        try {
            const response = await EmpresasBlacklistRepository.deleteEmpresasBlacklistApiRequest(payload);  
            if (response.success) {
                toast.success("Blacklist deleted successfully");
                // Dispatch with the ID, as this slice reducer still expects it for optimistic removal
                dispatch(deleteBlacklistItemSuccess(black_number_id));
                await EmpresasBlacklistService.getEmpresasBlacklist(dispatch, tenantID, search, sort, pages, page_size);   // Re-fetch the list to update UI
            } else {
                let errorMessage = response.error || "Failed to delete blacklist entry.";
                if (response.error === "An error occurred while processing your request") {
                    errorMessage = "Phone number already entered multible times";
                }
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

    static async bulkUploadEmpresasBlacklist(
        file: File,
        tenantID: string,
        search: string,
        sort: string,
        pages: number,
        page_size: number,
        dispatch: AppDispatch
    ) {
        dispatch(createBlacklistItemStart());
        try {
            const formData = new FormData();
            formData.append('file', file);
            formData.append('tenant_id', tenantID);
            // Add any other fields if required by backend
            const response = await EmpresasBlacklistRepository.bulkUploadEmpresasBlacklistApiRequest(formData);

            // Always return the backend response for UI to show report, even if errors exist
            if (response.data) {
                // Optionally, you can show a toast here for full success
                if (response.data.total === response.data.inserted) {
                    toast.success(`Bulk upload finished: All ${response.data.total} records inserted successfully.`);
                } else {
                    toast.success(`Bulk upload finished: ${response.data.inserted} of ${response.data.total} records inserted. ${response.data.errors?.length || 0} failed.`);
                }
                dispatch(createBlacklistItemSuccess());
                await EmpresasBlacklistService.getEmpresasBlacklist(dispatch, tenantID, search, sort, pages, page_size);
            } else if (response.error) {
                // If backend returns error but also data (partial success), still return for UI
                toast.error(response.error);
            }
            return response;
        } catch (error: any) {
            const errorMessage = error.response?.data?.message || error.message || "Unknown error occurred during bulk upload";
            dispatch(createBlacklistItemFailure(errorMessage));
            toast.error(errorMessage);
            return { success: false, error: errorMessage };
        }
    }


    static async downloadEmpresasBlacklistCsvTemplate(): Promise<{ success: boolean; error?: string }> {
        try {
            const result = await EmpresasBlacklistRepository.downloadEmpresasBlacklistCsvTemplateApiRequest();
            if (!result.success || !result.blob) {
                let errorMessage = result.error || "Failed to download template";
                toast.error(errorMessage);
                return { success: false, error: errorMessage };
            }
            const url = window.URL.createObjectURL(result.blob);
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", "empresas_blacklist_template.csv");
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
            return { success: true };
        } catch (err: any) {
            toast.error("Failed to download template");
            return { success: false, error: "Failed to download template" };
        }
    }
}