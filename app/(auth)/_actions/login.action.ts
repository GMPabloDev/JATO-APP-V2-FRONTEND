"use server"

import { cookies } from "next/headers"
import { LoginFormValues } from "../_schemas/login-user.schema"

type ActionResponse = {
  success: boolean;
  accessToken?: string;
  error?: string;
}

export const loginAction = async (values: LoginFormValues): Promise<ActionResponse> => {
  const cookieStore = await cookies();
  try {
    const response = await fetch(`http://localhost:8000/api/v1/auth/login`, {
      method: "POST",
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values)
    });

    const body = await response.json();

    if (!response.ok) {
      // Extraer el mensaje exacto que manda tu backend
      return { success: false, error: body.error?.message || "Error al iniciar sesión" };
    }

    // Setear Cookie
    cookieStore.set({
      name: 'refreshToken',
      value: body.data.refreshToken, // Recuerda cambiar tu backend para devolver esto o usar la estrategia de cookie
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7,
      sameSite: process.env.NODE_ENV === "production" ? "strict" : "lax",
      path: "/"
    });

    return { success: true, accessToken: body.data.accessToken };

  } catch (error) {
    console.log(error);
    return { success: false, error: "Error de conexión con el servidor" };
  }
}