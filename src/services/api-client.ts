import type { AxiosRequestConfig } from "axios";
import api from "./axios-instance";
import { handleAxiosError } from "./handle-axios-error";
import type { TRequestMode, TRequestOptions } from "@/types/api.types";

function getRequestConfig(
  options: TRequestOptions,
  mode: TRequestMode,
): AxiosRequestConfig {
  return {
    headers: options.headers,
    params: options.params,
    withCredentials: mode === "in-app",
    withXSRFToken: mode === "in-app",
    validateStatus: options.expectedStatuses
      ? (status) =>
        (status >= 200 && status < 300) || options.expectedStatuses!.includes(status)
      : undefined,
  };
}

export const apiClient = {
  async get<T>(
    url: string,
    options: TRequestOptions = {},
    mode: TRequestMode = options.mode ?? "in-app",
  ): Promise<T> {
    try {
      const response = await api.get<T>(url, getRequestConfig(options, mode));
      return response.data;
    } catch (error: unknown) {
      console.error("API GET error:", error);
      return handleAxiosError(error, {
        defaultMessage: "Failed to fetch resource",
      });
    }
  },

  async post<T>(
    url: string,
    data?: unknown,
    options: TRequestOptions = {},
    mode: TRequestMode = options.mode ?? "in-app",
  ): Promise<T> {
    try {
      const response = await api.post<T>(
        url,
        data,
        getRequestConfig(options, mode),
      );
      return response.data;
    } catch (error: unknown) {
      return handleAxiosError(error, {
        defaultMessage: "Failed to post resource",
      });
    }
  },

  async put<T>(
    url: string,
    data?: unknown,
    options: TRequestOptions = {},
    mode: TRequestMode = options.mode ?? "in-app",
  ): Promise<T> {
    try {
      const response = await api.put<T>(
        url,
        data,
        getRequestConfig(options, mode),
      );
      return response.data;
    } catch (error: unknown) {
      return handleAxiosError(error, {
        defaultMessage: "Failed to update resource",
      });
    }
  },

  async patch<T>(
    url: string,
    data?: unknown,
    options: TRequestOptions = {},
    mode: TRequestMode = options.mode ?? "in-app",
  ): Promise<T> {
    try {
      const response = await api.patch<T>(
        url,
        data,
        getRequestConfig(options, mode),
      );
      return response.data;
    } catch (error: unknown) {
      return handleAxiosError(error, {
        defaultMessage: "Failed to patch data",
      });
    }
  },

  async delete<T>(
    url: string,
    options: TRequestOptions = {},
    mode: TRequestMode = options.mode ?? "in-app",
  ): Promise<T> {
    try {
      const response = await api.delete<T>(
        url,
        getRequestConfig(options, mode),
      );
      return response.data;
    } catch (error: unknown) {
      return handleAxiosError(error, {
        defaultMessage: "Failed to delete data",
      });
    }
  },
};

const serverApi = api.create({
  baseURL: `${process.env.API_BASE_URL || "http://localhost:8000"}/api/v1`,
});

export const serverApiClient = {
  async post<T>(
    url: string,
    data?: unknown,
    options: TRequestOptions = {},
  ): Promise<T> {
    try {
      const response = await serverApi.post<T>(
        url,
        data,
        getRequestConfig(options, "anonymous"),
      );
      return response.data;
    } catch (error: unknown) {
      return handleAxiosError(error, {
        defaultMessage: "Failed to post resource",
      });
    }
  },
};