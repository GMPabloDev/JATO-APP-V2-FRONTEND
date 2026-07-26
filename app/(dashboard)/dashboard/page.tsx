"use client";

import { Loader2 } from "lucide-react";
import { useUser } from "../_hooks/useUser";

export default function DashboardPage() {
  // Usamos el hook. Toda la magia (fetch, refresh, sync) ocurre dentro.
  const { data, isLoading, isError, error } = useUser();

  if (isLoading) {
    return (
      <div className="flex h-[50vh] w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-4 text-red-500 bg-red-50 border border-red-200 rounded-md">
        Error al cargar perfil: {(error as Error).message}
      </div>
    );
  }

  const user = data?.user;

  return (
    <div className="p-8 space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Bienvenido al panel de control de Jato Pe.
        </p>
      </div>

      {/* Tarjeta de Usuario */}
      <div className="bg-card text-card-foreground rounded-xl border shadow-sm max-w-lg overflow-hidden">
        <div className="p-6 flex flex-row items-center gap-4">
          <div className="relative flex h-16 w-16 shrink-0 overflow-hidden rounded-full bg-primary/10 items-center justify-center">
            <span className="text-2xl font-bold text-primary">
              {user?.name?.[0]?.toUpperCase() || "U"}
            </span>
          </div>
          <div className="flex flex-col">
            <h2 className="text-xl font-semibold leading-none tracking-tight">
              {user?.name || "Usuario Sin Nombre"}
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              {user?.email}
            </p>
          </div>
        </div>

        <div className="px-6 py-4 bg-muted/50 border-t space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="font-medium text-muted-foreground">ID de Usuario:</span>
            <span className="font-mono text-xs bg-background px-2 py-1 rounded border">
              {user?.id}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="font-medium text-muted-foreground">Roles:</span>
            <div className="flex gap-1">
              {user?.roles.map((role) => (
                <span key={role} className="px-2 py-0.5 bg-primary/10 text-primary rounded-full text-xs font-medium">
                  {role}
                </span>
              ))}
            </div>
          </div>
          <div className="flex justify-between items-center">
            <span className="font-medium text-muted-foreground">Estado:</span>
            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${!user?.isDisabled ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {!user?.isDisabled ? 'Activo' : 'Deshabilitado'}
            </span>
          </div>
        </div>
      </div>

      {/* Ejemplo para futuras secciones */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {/* Aquí podrías mapear tus companies/favorites */}
      </div>
    </div>
  );
}