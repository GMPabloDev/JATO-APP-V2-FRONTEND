import { useAuthStore } from "@/app/(auth)/_stores/useAuthStore";
import { toast } from "sonner";

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

interface FetchOptions extends RequestInit {
  headers?: Record<string, string>;
}

// Función auxiliar para unir headers
const getHeaders = (token: string | null) => {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  return headers;
};

export const fetchClient = async <T>(endpoint: string, options: FetchOptions = {}): Promise<T> => {
  // 1. Obtener token actual del store
  let token = useAuthStore.getState().accessToken;

  const url = `${API_URL}${endpoint}`;

  // 2. Primer intento de petición
  let response = await fetch(url, {
    ...options,
    headers: {
      ...getHeaders(token),
      ...options.headers,
    },
  });

  // 3. Manejo de error 401 (Token expirado)
  if (response.status === 401) {
    try {
      // Intentamos refrescar llamando a nuestro Proxy de Next.js
      const refreshRes = await fetch("/api/auth/refresh", {
        method: "POST"
      });

      if (!refreshRes.ok) throw new Error("Refresh failed");

      const refreshData = await refreshRes.json();
      const newToken = refreshData.accessToken;

      // Actualizamos el store con el nuevo token
      useAuthStore.getState().setAccessToken(newToken);

      // 4. Reintentamos la petición original con el nuevo token
      response = await fetch(url, {
        ...options,
        headers: {
          ...getHeaders(newToken),
          ...options.headers,
        },
      });

    } catch (error) {
      // Si falla el refresh, cerramos sesión
      useAuthStore.getState().logout();
      // Opcional: Redirigir usando window (ya que estamos fuera de un componente React)
      window.location.href = "/auth/login";
      throw new Error("Sesión expirada");
    }
  }

  // 5. Manejo de otros errores
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const errorMessage = errorData.error?.message || errorData.message || "Error en la petición";
    throw new Error(errorMessage);
  }

  // 6. Devolver datos tipados
  // Asumimos que tu backend siempre devuelve { success: true, data: ... }
  // Ajusta esto según la estructura real de tu API.
  const json = await response.json();
  return json.data ? json.data : json;
};