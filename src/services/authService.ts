import { AuthRepository } from "@/repositories/authRepository";
import { AppDispatch } from "@/store";
import { loginFailure, loginRequest, loginSuccess } from "@/store/slices/auth/authSlice";
import { toast } from "sonner";
import { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';
import { Utils } from "@/lib/utils";
import { twoFactorFailure, twoFactorlogout, twoFactorRequest, twoFactorSuccess,twoFactorLogoutRequest } from "@/store/slices/auth/twoFactor.Slice";
import { setAuthTokenWithExpiration } from "@/lib/cookies";


export class AuthService {

  static async Login(credential: { email: string; password: string }, dispatch: AppDispatch, router: AppRouterInstance) {
    const encryptedEmail = Utils.encryptData(credential.email, "Hello");

    dispatch(loginRequest());

    try {
      // Fetching data from the repository
      const response = await AuthRepository.loginApiRequest(credential);

      if (response.data.status === "Success") {
        dispatch(loginSuccess(response.data));
        console.log(response.data.status);
        
        router.push(`/login/${encodeURIComponent(encryptedEmail)}`);
      } else if (response.data.status === "Invalid password" ||
        response.data.status === "Invalid email address") {
        dispatch(loginFailure("Incorrect email or password"));
        console.log("Incorrect email or password");
        toast.error("Incorrect email or password");
      } else {
        dispatch(loginFailure("An error occurred"));
        toast.error("An error occurred");
        console.log("An error occurred");
      }

      return response;

    } catch (error: any) {
      dispatch(loginFailure(error.message || "Unknown error occurred"));
      toast.error("An error occurred");
    }
  }

  
  static async twoFactor(body: any, dispatch: AppDispatch, router: AppRouterInstance) {
    console.log(body.email);
    console.log(body.otp);

    dispatch(twoFactorRequest());

    try {
      const result = await AuthRepository.twoFactorApiRequest(body);

      if (result.success && result.data) {
        // Dispatch success with the raw data, let the reducer handle UserModel creation and localStorage

        dispatch(twoFactorSuccess({
          token: result.data.token,
          user: result.data.user,
          
        }));
        // const userModel = UserModel.fromJson(result.data);
        // if (typeof window !== 'undefined') {
        //   setAuthTokenWithExpiration("userData", JSON.stringify(JSON.stringify(userModel)))
        //   setAuthTokenWithExpiration("tenant_id",result.data.tenants["Voisek B2C"])
        // }
        console.log(result.data.status);
        router.push("/");
        toast.success("Verifying successful! Completed");
      } else {
        let errorMessage = "An error occurred";
        if (result.error === "OTP must be a 6 digit number") {
          errorMessage = "OTP is in-completed";
        } else if (result.error === "'email'") {
          errorMessage = "OTP is in-completed";
        }
        else if (result.error === "incorrect otp") {
          errorMessage = "Wrong OTP";
        } else if (result.error === "otp_expired") {
          errorMessage = "OTP was expired";
        } else if (result.error) {
          errorMessage = result.error;
        }
        dispatch(twoFactorFailure(errorMessage));
        toast.error(errorMessage);
        console.log("An error occurred:", errorMessage);
      }
      return result;
    } catch (error: any) {
      const errorMessage = error.message || "Unknown error occurred";
      dispatch(twoFactorFailure(errorMessage));
      toast.error(errorMessage);
    }

  }

  static async resendOtp(body: any, dispatch: AppDispatch) {
    dispatch(twoFactorRequest()); // Set loading state

    try {
      const result = await AuthRepository.resendOtpApiRequest(body);

      if (result.success) {
        toast.success("OTP resent successfully!");
        console.log("New OTP sent:", result.data);
        dispatch(twoFactorSuccess(result.data)); // Clear error state
      } else {
        console.error("Resend OTP failed:", result.error); // Log error for debugging
        toast.error(result.error || "Failed to resend OTP");
        dispatch(twoFactorFailure(result.error || "Failed to resend OTP")); // Set error state
      }
    } catch (error: any) {
      console.error("Error in resendOtp:", error); // Log error for debugging
      const errorMessage = error.message || "Unknown error occurred";
      toast.error(errorMessage);
      dispatch(twoFactorFailure(errorMessage)); // Set error state
    }
  }

  static async logout(dispatch: AppDispatch, router: AppRouterInstance) {
    dispatch(twoFactorLogoutRequest());

    try {
      const result = await AuthRepository.logoutApiRequest();

      if (result.success && result.data) {
        // Dispatch success with the raw data, let the reducer handle UserModel creation and localStorage
        dispatch(twoFactorlogout(router));
        
        router.push("/login");
        toast.success("Logout successful! Completed");
      } else {
        let errorMessage = "An error occurred";
        if (result.error === "Invalid token" || "Authentication credentials were not provided.") {
          errorMessage = "An error occurred";

          
          toast.error(errorMessage);
          console.log("An error occurred:", errorMessage);
        }
      }
      return result;
    } catch (error: any) {
      const errorMessage = error.message || "Unknown error occurred";
      toast.error(errorMessage);
    }
  }

  static async tokenKeepAlive() {
    

    try {
      const result = await AuthRepository.tokenKeepAliveApiRequest();

      if (result.success && result.data) {
        // Dispatch success with the raw data, let the reducer handle UserModel creation and localStorage
        console.log("Token refreshed");
    
      } else {
        let errorMessage = "An error occurred";
        if (result.error === "Invalid token" || "Authentication credentials were not provided.") {
          errorMessage = "An error occurred";

          
          toast.error(errorMessage);
          console.log("An error occurred:", errorMessage);
        }
      }
      return result;
    } catch (error: any) {
      const errorMessage = error.message || "Unknown error occurred";
      toast.error(errorMessage);
    }
  }
}
