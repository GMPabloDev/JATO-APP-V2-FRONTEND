import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST() {
  const cookieStore = await cookies();
  const refreshToken = cookieStore.get("refreshToken")?.value;

  if (!refreshToken) {
    return NextResponse.json({ error: "No refresh token" }, { status: 401 });
  }

  try {

    const res = await fetch(`${process.env.API_URL}/auth/refresh`, {
      method: "GET", 
      headers: {
        Cookie: `refreshToken=${refreshToken}`,
      },
    });

    if (!res.ok) {
      cookieStore.delete("refreshToken");
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }

    const data = await res.json();

    if (data.data.newRefreshToken) {
      cookieStore.set({
        name: 'refreshToken',
        value: data.data.newRefreshToken,
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        maxAge: 60 * 60 * 24 * 7,
        sameSite: process.env.NODE_ENV === "production" ? "strict" : "lax",
        path: "/"
      });
    }

    return NextResponse.json({ accessToken: data.data.accessToken });

  } catch (error) {
    return NextResponse.json({ error: "Internal Error" }, { status: 500 });
  }
}