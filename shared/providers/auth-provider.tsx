"use client";

import { useEffect } from "react";
import { useAuthStore } from "@/app/(auth)/_stores/useAuthStore";

interface RefreshResponse {
  data: {
    accessToken: string,
    newRefreshToken: string
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const setAccessToken = useAuthStore((s) => s.setAccessToken);
  const accessToken = useAuthStore((s) => s.accessToken);

  useEffect(() => {
    const initAuth = async () => {
      if (!accessToken) {
        try {
          const res = await fetch("/api/auth/refresh", {
            method: "POST",
            credentials: "include", // 🔑 para enviar cookies
            headers: {
              "Content-Type": "application/json",
            },
          });
          if (!res.ok) {
            // 401 → no refresh token válido
            setAccessToken(null);
            return;
          }

          const data = await res.json();
          setAccessToken(data.accessToken);
        } catch (e) {
          console.error("Error refreshing token", e);
          setAccessToken(null);
        }
      }
    };

    initAuth();
  }, [accessToken, setAccessToken]);

  return <>{children}</>;
}