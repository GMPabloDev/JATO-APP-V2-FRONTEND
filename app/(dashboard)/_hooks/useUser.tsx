import { useAuthStore, User } from "@/app/(auth)/_stores/useAuthStore";
import { fetchClient } from "@/shared/lib/fetch-client";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";

// Definimos el tipo de respuesta esperado
interface UserResponse {
  user: User
}

export function useUser() {
  const { setUser } = useAuthStore();
  const isAuth = useAuthStore((s) => s.isAuth);

  const query = useQuery({
    queryKey: ["me"],
    queryFn: () => fetchClient<UserResponse>("/auth/user"),
    // Solo ejecutamos si tenemos autenticación (o creemos tenerla)
    // Esto evita llamadas innecesarias si el usuario hizo logout
    enabled: isAuth,
    retry: 1,
    staleTime: 1000 * 60 * 5, // Consideramos la data fresca por 5 minutos
  });

  // Sincronización con Zustand (Efecto controlado)
  // Lo hacemos aquí para encapsular la lógica "sucia" dentro del hook
  // y que tus componentes queden limpios.
  useEffect(() => {
    if (query.data?.user) {
      setUser(query.data.user);
    }
  }, [query.data, setUser]);

  return query;
}