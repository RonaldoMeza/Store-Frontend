import { RegisterForm } from "@/auth/RegisterForm";
import { Button } from "@/shared/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function RegisterPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center bg-muted/50 py-20 dark:bg-background">
      {/* Botón Regresar posicionado en la parte superior izquierda */}
      <div className="absolute left-4 top-4 md:left-8 md:top-8">
        <Link href="/login">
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
          <h1 className="text-3xl font-bold tracking-tight text-primary">Create Account</h1>
          <p className="mt-2 text-sm text-muted-foreground">Join us today</p>
        </div>
        <RegisterForm />
      </div>
    </div>
  );
}
