import Image from "next/image";
import Link from "next/link";
import { Button } from "@/shared/ui/button";

export function HeroSection() {
  return (
    <section className="container pt-10 md:pt-20">
      <div className="grid gap-10 md:grid-cols-2 md:items-center">
        <div className="flex flex-col items-start gap-6">
          <h1 className="text-5xl font-extrabold tracking-tight text-primary sm:text-6xl md:text-7xl">
            Sustainably <br />
            <span className="text-foreground">Stylish. Naturally</span> <br />
            <span className="text-slate-400">You</span>
          </h1>
          <p className="max-w-[500px] text-lg text-muted-foreground">
            Discover the latest trends in sustainable fashion and education.
            Elevate your style and skills with our curated collection.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/courses">
              <Button size="lg" className="btn-pill h-14 px-8 text-lg">
                Explore Products
              </Button>
            </Link>
          </div>
        </div>
        <div className="relative aspect-square md:aspect-[4/3]">
          <div className="absolute inset-0 -z-10 rounded-full bg-secondary/50 blur-3xl" />
          <Image
            src="https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=fashion%20model%20woman%20wearing%20sustainable%20clothing%20nature%20background%20clean%20minimalist&image_size=landscape_4_3"
            alt="Hero Fashion"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover rounded-3xl"
            priority
          />
        </div>
      </div>
    </section>
  );
}
