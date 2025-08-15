import axiosInstance from "@/lib/axiosInstance";

export class PasswordService {
  static async changePassword({
    currentPassword,
    newPassword,
    confirmNewPassword,
  }: {
    currentPassword: string;
    newPassword: string;
    confirmNewPassword: string;
  }) {
    try {
      const response = await axiosInstance.post(
        "/voisek/api/v1/user/change_password",
        {
          currentPassword,
          newPassword,
          confirmNewPassword,
        }
      );
      return response.data.status;
    } catch (err: any) {
      throw (
        err.response?.data?.status ||
        err.response?.data?.message ||
        err.message ||
        "Failed to update password. Please try again."
      );
    }
  }
}
