import { apiClient } from "@/services/api-client";

export async function ensureCsrfCookie() {
    await apiClient.get("/auth/csrf/");
}
