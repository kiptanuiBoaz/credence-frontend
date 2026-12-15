"use client";

import { useAllauthAuthMutation } from "./useAllauthAuthMutation";

export function useAllauthSignup() {
    return useAllauthAuthMutation("signup");
}
