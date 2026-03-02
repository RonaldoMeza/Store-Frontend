import { PublicProduct } from "@/services/productService";
import { CourseCard } from "./CourseCard";

interface CoursesPageProps {
  products?: PublicProduct[];
}

const EMPTY_PRODUCTS: PublicProduct[] = [];

export function CoursesPage({ products = EMPTY_PRODUCTS }: CoursesPageProps) {
  return (
    <div className="container py-20">
      <h1 className="text-4xl font-bold">Course Catalog</h1>
      {products.length === 0 ? (
        <p className="mt-4 text-muted-foreground">No courses found.</p>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <CourseCard
              key={product.slug}
              title={product.name}
              price={product.price}
              instructor="DNK Team"
              image={product.imageUrl || "https://placehold.co/600x400"}
              slug={product.slug}
            />
          ))}
        </div>
      )}
    </div>
  );
}
