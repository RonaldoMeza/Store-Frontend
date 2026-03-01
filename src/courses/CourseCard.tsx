import Image from "next/image";
import Link from "next/link";
import { Button } from "@/shared/ui/button";
import { Card, CardContent } from "@/shared/ui/card";

export function CourseCard({ 
  title, 
  price, 
  instructor, 
  image,
  slug
}: { 
  title: string;
  price: number;
  instructor: string;
  image: string;
  slug: string;
}) {
  return (
    <Card className="flex flex-col bg-white shadow-md overflow-hidden border-none rounded-none w-full max-w-[18rem]">
      <Link href={`/courses/${slug}`} className="relative h-48 w-full block">
        <Image 
            src={image} 
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform hover:scale-105"
        />
      </Link>
      <CardContent className="p-4 text-sm flex flex-col gap-1.5">
        <p className="text-slate-600 font-medium">${price.toFixed(2)}</p>
        <Link href={`/courses/${slug}`}>
          <h3 className="text-slate-800 text-base font-medium line-clamp-1 hover:text-primary transition-colors" title={title}>{title}</h3>
        </Link>
        <p className="text-slate-500 text-xs">By {instructor}</p>
        <div className="grid grid-cols-2 gap-2 mt-3">
          <Button variant="secondary" size="sm" className="bg-slate-100 text-slate-600 hover:bg-slate-200 rounded-none h-9 transition-transform active:scale-95">
            Add to cart
          </Button>
          <Button size="sm" className="bg-slate-800 text-white hover:bg-slate-700 rounded-none h-9 transition-transform active:scale-95">
            Buy now
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
