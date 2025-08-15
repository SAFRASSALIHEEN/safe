import axios from "../lib/axiosInstance";
import { ApiEndpoints } from "@/constants/apiEndpoints";


export class AuthRepository {


  static async loginApiRequest(body: any): Promise<any> {


    try {

      const response = await axios.post(
        ApiEndpoints.LOGIN,
        body
      );

      // console.log(response.data)

      if (response.status === 200) {
        return response;
      }
      throw new Error(response.data.error || 'Failed to auth');

    } catch (error: any) {
       throw new Error(error || 'Failed to Login');

    }
  }

  static async twoFactorApiRequest(body: any): Promise<{ success: boolean; data?: any; error?: string }> {
    try {
      const response = await axios.post(
        ApiEndpoints.TWOFACTOR,
        body
      );

      if (response.status === 200) {
        return { success: true, data: response.data };
      }

      return { success: false, error: 'Unexpected API response' };

    } catch (error: any) {
      if (error.response && error.response.status === 400) {
        return { success: false, error: error.response.data.status || 'Invalid OTP' };
      }
      // Handle other errors (network issues, other API errors)
      let errorMessage = 'Network error occurred'; 
      if (error.response) {
        errorMessage = `API error: ${error.response.status} - ${error.response.data.message || 'Unknown error'}`;
      } else if (error.request) {
        errorMessage = 'No response from server';
      } else {
        errorMessage = error.message;
      }
      return { success: false, error: errorMessage };
    }
  }


static async resendOtpApiRequest(body: any): Promise<{ success: boolean; data?: any; error?: string }> {
  try {
    const response = await axios.post(ApiEndpoints.RESEND, body);

    if (response.status === 200) {
      return { success: true, data: response.data };
    }

    return { success: false, error: 'Unexpected API response' };
  } catch (error: any) {
    console.error("Error in resendOtpApiRequest:", error); // Log the error for debugging
    let errorMessage = 'Network error occurred';
    if (error.response) {
      switch (error.response.status) {
        case 400:
          if (error.response.data.error_code === 1) {
            errorMessage = "Email required in request body";
          } else if (error.response.data.error_code === 3) {
            errorMessage = "OTP is still valid. Please check your email";
          } else if (error.response.data.error_code === 5) {
            errorMessage = "SMTP credentials are not set in environment variables";
          }
          break;
        case 404:
          if (error.response.data.error_code === 2) {
            errorMessage = "User not found with this email";
          }
          break;
        case 429:
          if (error.response.data.error_code === 4) {
            errorMessage = "Too many OTP resend attempts. Try again later";
          }
          break;
        default:
          errorMessage = `API error: ${error.response.status} - ${error.response.data.message || 'Unknown error'}`;
      }
    } else if (error.request) {
      console.error("No response received:", error.request); // Log request details
      errorMessage = 'No response from server';
    } else {
      console.error("Error message:", error.message); // Log error message
      errorMessage = error.message;
    }
    return { success: false, error: errorMessage };
  }
}





  static async logoutApiRequest(): Promise<{ success: boolean; data?: any; error?: string }> {

     
    try {
      

      const response = await axios.post(
        ApiEndpoints.LOGOUT,
      );
      console.log(response);
      

      if (response.status === 200) {
        return { success: true, data: response.data };
      }

      return { success: false, error: 'Unexpected API response' };

    } catch (error: any) {
      if (error.response && error.response.status === 401) {
        return { success: false, error: error.response.data.status};
      }
      // Handle other errors (network issues, other API errors)
      let errorMessage = 'Network error occurred'; 
      if (error.response) {
        errorMessage = `API error: ${error.response.status} - ${error.response.data.message || 'Unknown error'}`;
      } else if (error.request) {
        errorMessage = 'No response from server';
      } else {
        errorMessage = error.message;
      }
      return { success: false, error: errorMessage };
    }
  }


  static async tokenKeepAliveApiRequest(): Promise<{ success: boolean; data?: any; error?: string }> {

     
    try {
      

      const response = await axios.post(
        ApiEndpoints.TOKENKEEPALIVE,
      );
      console.log(response);
      

      if (response.status === 200) {
        return { success: true, data: response.data };
      }

      return { success: false, error: 'Unexpected API response' };

    } catch (error: any) {
      if (error.response && error.response.status === 401) {
        return { success: false, error: error.response.data.status};
      }
      // Handle other errors (network issues, other API errors)
      let errorMessage = 'Network error occurred'; 
      if (error.response) {
        errorMessage = `API error: ${error.response.status} - ${error.response.data.message || 'Unknown error'}`;
      } else if (error.request) {
        errorMessage = 'No response from server';
      } else {
        errorMessage = error.message;
      }
      return { success: false, error: errorMessage };
    }
  }

};


