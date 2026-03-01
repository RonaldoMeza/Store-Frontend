import Link from "next/link";
import { Button } from "@/shared/ui/button";

export default function FavoritesPage() {
  return (
    <div className="container py-20">
      <div className="max-w-2xl space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Favorites</h1>
          <p className="text-muted-foreground">
            Guarda aquí tus cursos y productos favoritos.
          </p>
        </div>
        <div className="rounded-2xl border border-dashed p-10 text-center">
          <p className="text-sm text-muted-foreground">
            Aún no tienes favoritos.
          </p>
          <div className="mt-6">
            <Button asChild>
              <Link href="/courses">Explorar cursos</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
