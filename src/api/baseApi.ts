import { store } from "@redux/store";
import { AxiosRequestConfig, AxiosResponse } from "axios";
import axiosInstance from "./axiosInstance";

export default class BaseApi {
  // Merge request configuration with base URL and headers
  private mergeRequestConfig(config?: AxiosRequestConfig): AxiosRequestConfig {
    if (!config) config = {};

    if (!config.baseURL) config.baseURL = import.meta.env.VITE_BACKEND_BASE_URL;

    const user = store.getState().user_store?.user_info as any;

    if (!config.headers)
      config.headers = {
        Authorization: `Bearer ${user?.tokens?.access?.token}`,
      };

    return config;
  }

  // POST request
  async post(
    url: string,
    body: any,
    config?: AxiosRequestConfig
  ): Promise<AxiosResponse> {
    config = this.mergeRequestConfig(config);

    const response = await axiosInstance.post(url, body, config);
    console.log("the response is", response);
    return response;
  }

  // GET request
  async get(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse> {
    config = this.mergeRequestConfig(config);
    return axiosInstance.get(url, config);
  }

  // PATCH request
  async patch(
    url: string,
    body: any,
    config?: AxiosRequestConfig
  ): Promise<AxiosResponse> {
    config = this.mergeRequestConfig(config);
    return axiosInstance.patch(url, body, config);
  }

  // PUT request
  async put(
    url: string,
    body: any,
    config?: AxiosRequestConfig
  ): Promise<AxiosResponse> {
    config = this.mergeRequestConfig(config);
    return axiosInstance.put(url, body, config);
  }

  // DELETE request
  async delete(
    url: string,
    body?: any,
    config?: AxiosRequestConfig
  ): Promise<AxiosResponse> {
    config = this.mergeRequestConfig(config);
    if (body) config.data = body;

    return axiosInstance.delete(url, config);
  }

  // Helper function to build the full URL with query parameters
  buildUrl(url: string, params?: any): string {
    return `${url}${this.buildQueryString(params)}`;
  }

  // Helper function to build query string from params
  private buildQueryString(params: any): string {
    let qs = "";
    const separator = "&";

    if (params) {
      qs = Object.entries(params)
        .filter(([value]) => value != null)
        .map(([key, value]) => {
          switch (typeof value) {
            case "undefined":
              value = null;
              break;
            case "object":
              if (value instanceof Date) {
                value = value.toISOString();
              } else if (Array.isArray(value)) {
                return value
                  .map((v) => `${key}[]=${encodeURIComponent(v as string)}`)
                  .join(separator);
              } else {
                throw new Error("Object is unsupported by this parser");
              }
              break;
            default:
              value = encodeURIComponent(value as string);
              break;
          }

          return `${key}=${value}`;
        })
        .join(separator);
    }

    return qs ? "?" + qs : "";
  }
}
