import type { Metadata } from 'next'
import Link from 'next/link';
import { LoginForm } from '../_components/LoginForm';

export const metadata: Metadata = {
  title: 'Jato Pe | Crear cuenta',
  description: '...',
  robots: {
    index: false,
    follow: false
  }
}

export default function LoginPage() {
  return (
    <div className="flex flex-col justify-center mx-auto w-full">
      <div className="mb-6">
        <h3 className="text-4xl font-bold tracking-tight text-primary">
          Bienvenido de vuelta
        </h3>
        <p className="text-muted-foreground text-xs mt-2">
          Ingresa a tu cuenta para continuar con tu experiencia inmobiliaria
        </p>
      </div>

      <LoginForm />

      <p className=" text-sm text-muted-foreground mt-4">
        ¿No tienes cuenta?{" "}
        <Link href="/auth/new-account" className="font-bold text-primary hover:underline">
          Crea una
        </Link>
      </p>
    </div>
  );
}
