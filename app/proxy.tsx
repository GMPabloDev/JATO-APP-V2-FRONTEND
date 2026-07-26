import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  const refreshToken = request.cookies.get('refreshToken')?.value;

  // Rutas que requieren estar logueado
  const dashboardPaths = ['/dashboard'];
  // Rutas que requieren NO estar logueado
  const authPaths = ['/login', '/register', '/forgot-password'];

  const { pathname } = request.nextUrl;

  // 1. Protección del Dashboard
  if (dashboardPaths.some(path => pathname.startsWith(path))) {
    if (!refreshToken) {
      const url = request.nextUrl.clone();
      url.pathname = '/login';
      // url.searchParams.set('callbackUrl', pathname); // Opcional
      return NextResponse.redirect(url);
    }
  }

  // 2. Protección del Login (Si ya estás logueado, no entras al login)
  if (authPaths.some(path => pathname.startsWith(path))) {
    if (refreshToken) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/auth/:path*'],
}