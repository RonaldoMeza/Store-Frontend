import { Button } from "@/shared/ui/button";
import { CourseCard } from "@/courses/CourseCard";
import { PublicProduct } from "@/services/productService";

interface FavoritePicksSectionProps {
   products?: PublicProduct[];
}

const EMPTY_PRODUCTS: PublicProduct[] = [];

export function FavoritePicksSection({ products = EMPTY_PRODUCTS }: FavoritePicksSectionProps) {
   // If no products are passed, we could either show nothing or show a placeholder.
   // For now, let's just render what we have.
   const displayProducts = products.slice(0, 8);

   return (
      <section className="container">
         <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold text-primary">Favorite Picks</h2>
            <p className="mt-2 text-muted-foreground">Discover what others are loving right now.</p>

            <div className="mt-6 flex flex-wrap justify-center gap-2">
               {["All", "Design", "Development", "Business", "Marketing", "Photography"].map((cat, i) => (
                  <Button
                     key={cat}
                     variant={i === 0 ? "default" : "outline"}
                     className="rounded-full px-6"
                  >
                     {cat}
                  </Button>
               ))}
            </div>
         </div>

         <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {displayProducts.length > 0 ? (
               displayProducts.map((product) => (
                  <CourseCard
                     key={product.slug}
                     title={product.name}
                     price={product.price}
                     instructor="Diego Meza Pastrana"
                     image={product.imageUrl || "https://placehold.co/600x400"}
                     slug={product.slug}
                  />
               ))
            ) : (
               <div className="col-span-full text-center text-muted-foreground">
                  No products found.
               </div>
            )}
         </div>
      </section>
   );
}
