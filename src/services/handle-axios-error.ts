import axios from "axios";
import type { TApiErrorOptions } from "@/types/api.types";

function getResponseMessage(data: unknown): string | undefined {
    if (typeof data !== "object" || data === null) {
        return undefined;
    }

    if ("detail" in data && typeof data.detail === "string") {
        return data.detail;
    }

    if ("message" in data && typeof data.message === "string") {
        return data.message;
    }

    return undefined;
}

export function handleAxiosError(
    error: unknown,
    { defaultMessage }: TApiErrorOptions,
): never {
    if (axios.isAxiosError(error)) {
        throw new Error(
            getResponseMessage(error.response?.data) ??
            (error.response ? defaultMessage : error.message || defaultMessage),
        );
    }

    if (error instanceof Error) {
        throw error;
    }

    throw new Error(defaultMessage);
}