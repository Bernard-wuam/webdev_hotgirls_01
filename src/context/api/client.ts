import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";

export const apiClient = axios.create({
  baseURL: "/api",
  withCredentials: true,
});

interface RetryableConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

export interface TokenHandler {
  getAcessToken: () => string | null;
  setAccessToken: (token: string | null) => void;
  onAuthFailure?: () => void;
}

let handlers: TokenHandler = {
  getAcessToken: () => null,
  setAccessToken: () => {},
};

export function configureAccesstoke(nextHandler: TokenHandler) {
  handlers = { ...handlers, ...nextHandler };
}

apiClient.interceptors.request.use((config) => {
  const token = handlers.getAcessToken();
  if (token && !config.headers.Authorization) {
    config.headers.setAuthorization(`Bearer ${token}`);
  }
  return config;
});

let refreshPromise: Promise<string | null> | null = null;

async function refreshAccesToken(): Promise<string | null> {
  if (!refreshAccesToken) {
    axios
      .get<{ data: string }>("api/refresh", {
        withCredentials: true,
      })
      .then((res) => {
        const nextToken = res.data.data;
        handlers.setAccessToken(nextToken);
        return nextToken;
      })
      .catch(() => {
        handlers.setAccessToken(null);
        handlers.onAuthFailure?.();
        return null;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
}

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as RetryableConfig | undefined;
    const status = error.response?.status;

    if (!originalRequest || status !== 401 || originalRequest._retry) {
      return Promise.reject(error);
    }
    //Do not attempt a second refresh if the failing call was  already /api/refresh or /api/loginuser
    if (
      originalRequest.url?.includes("/api/refresh") ||
      originalRequest.url?.includes("/api/loginuser")
    ) {
      return Promise.reject(error);
    }
    originalRequest._retry = true;
    const nextToken = await refreshAccesToken();
    if (!nextToken) {
      return Promise.reject(error);
    }
    originalRequest.headers.Authorization = `Bearer ${nextToken}`;
    return apiClient(originalRequest);
  },
);
