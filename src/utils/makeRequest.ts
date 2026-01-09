import axios, { AxiosRequestConfig } from 'axios';
import { ToastAndroid } from 'react-native';



interface MakeRequestParams {
  pathname: string;
  method?: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
  values?: any;
  params?: Record<string, any>;
  showMessage?: boolean;
  show_success_message?: boolean;
  show_error_message?: boolean;
  success_message?: string;
  error_message?: string;
  token?: boolean;
  isFormData?: boolean;
  abortController?: AbortController;
  checkStatus?: boolean;
}

interface ApiResponse<T> {
  status: string;
  success: boolean;
  code: number;
  message?: string;
  error?: { isOperational: boolean; status: string; statusCode: number };
  payload?: T;
  data?: T;
}


export const makeRequest = async <T>({
  pathname,
  method = 'POST',
  values,
  params,
  showMessage = false,
  show_success_message = true,
  show_error_message = true,
  success_message,
  error_message,
  token = false,
  isFormData = false,
  checkStatus = true,

}: MakeRequestParams): Promise<ApiResponse<T> | undefined> => {
  const API_URL = "https://jsonplaceholder.typicode.com"
  try {
    const headers: Record<string, string> = {};

    if (token) {


    }

    if (!isFormData) {
      headers['Content-Type'] = 'application/json';
    } else {
      headers['Content-Type'] = 'multipart/form-data';
    }

    const data = values ? (isFormData ? values : JSON.stringify(values)) : undefined;


    const response = await axios({
      method,
      url: `${API_URL}/${pathname}`,
      headers,
      params,
      data,

    } as AxiosRequestConfig);

    const { status, message, success } = response.data;

    if (!success && checkStatus) {
      throw new Error(message || 'Request failed');
    }

    if (showMessage) {
      if (status === 'success' && show_success_message) {
        ToastAndroid.show(success_message ?? message, ToastAndroid.SHORT);
      } else if (status === 'warning' && show_error_message) {
        ToastAndroid.show(error_message ?? message, ToastAndroid.SHORT);
      }
    }

    return response.data;
  } catch (err: any) {
    console.log("RAW ERROR in makeRequest:", err, pathname);

    if (axios.isAxiosError(err)) {
      const apiData = err.response?.data;
      const statusCode = err.response?.status ?? 500;
      const backendMessage =
        (apiData && (apiData.message || apiData.error || apiData.title)) ||
        "Unknown API error";

      console.log("AxiosError details:", {
        code: err.code,
        url: err.config?.url,
        status: statusCode,
        headers: err.response?.headers,
        data: apiData,
      });

      throw {
        isAxios: true,
        code: statusCode,
        message: backendMessage,
        details: apiData,
      };
    }

    throw {
      isAxios: false,
      code: 500,
      message: err?.message || "Something went wrong",
    };
  }
};