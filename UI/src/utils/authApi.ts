import axios, { AxiosError } from "axios";
import { VITE_API_BASE_URL } from "../../index";

const client = axios.create({
  baseURL: VITE_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

interface LoginResponse {
  auth_token: string;
  expires_in: number;
  jti: string;
}

interface ErrorResponse {
  message?: string;
  error?: string;
  title?: string;
  detail?: string;
}

export const authApi = {
  async login(username: string, password: string): Promise<string> {
    try {
      const res = await client.post<LoginResponse>("/api/Auth/Login", {
        username,
        password,
      });
      // Return just the token string
      return res.data.auth_token;
    } catch (error) {
      const axiosError = error as AxiosError<ErrorResponse>;

      // Log the full error for debugging
      console.error("Login API Error:", {
        status: axiosError.response?.status,
        statusText: axiosError.response?.statusText,
        data: axiosError.response?.data,
        message: axiosError.message,
      });

      // Extract error message from response
      let errorMessage = "Login failed. Please check your credentials.";

      if (axiosError.response?.data) {
        const errorData = axiosError.response.data;
        errorMessage =
          errorData.message ||
          errorData.error ||
          errorData.title ||
          errorData.detail ||
          errorMessage;
      } else if (axiosError.message) {
        errorMessage = axiosError.message;
      }

      // Throw error with meaningful message
      throw new Error(errorMessage);
    }
  },
};
