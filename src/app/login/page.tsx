import { LoginForm } from "@/auth/LoginForm";
import Link from "next/link";
import { Button } from "@/shared/ui/button";
import { ArrowLeft } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center bg-muted/50 py-20 dark:bg-background">
      {/* Botón Regresar posicionado en la parte superior izquierda */}
      <div className="absolute left-4 top-4 md:left-8 md:top-8">
        <Link href="/">
          <Button
            variant="ghost"
            className="group gap-2 pl-0 text-primary hover:bg-transparent hover:text-primary/80"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Regresar
          </Button>
        </Link>
      </div>

      <div className="w-full max-w-md space-y-8 rounded-3xl bg-white p-10 shadow-xl dark:bg-zinc-900/50 dark:border dark:border-zinc-800">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-primary">DNK STORE</h1>
          <h2 className="mt-2 text-sm text-muted-foreground">Sign in to your account</h2>
        </div>
        <LoginForm />
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="font-medium text-primary hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
