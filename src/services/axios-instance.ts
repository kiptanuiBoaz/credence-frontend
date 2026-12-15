import axios from "axios";

const DEFAULT_HEADERS = {
    "Content-Type": "application/json",
    Accept: "application/json",
};

const api = axios.create({
    baseURL:
        process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:8000/api/v1",
    withCredentials: true,
    withXSRFToken: true,
    xsrfCookieName: "csrftoken",
    xsrfHeaderName: "X-CSRFToken",
    headers: DEFAULT_HEADERS,
    timeout: 15000,
});

api.interceptors.response.use(
    (response) => response,
    (error: unknown) => {
        if (
            axios.isAxiosError(error) &&
            error.response?.status === 401 &&
            error.config?.withCredentials !== false &&
            !error.config?.url?.includes("/_allauth/") &&
            typeof window !== "undefined" &&
            window.location.pathname !== "/sign-in"
        ) {
            window.location.assign(
                new URL("/sign-in", window.location.origin).toString(),
            );
        }

        return Promise.reject(error);
    },
);

export default api;