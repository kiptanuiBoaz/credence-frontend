"use client";

import { useAllauthAuthMutation } from "./useAllauthAuthMutation";

export function useAllauthLogin() {
    return useAllauthAuthMutation("login");
}
