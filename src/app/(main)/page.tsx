import { HeroSection } from "./sections/HeroSection";
import { CategoriesSection } from "./sections/CategoriesSection";
import { StatsSection } from "./sections/StatsSection";
import { FeaturedSection } from "./sections/FeaturedSection";
import { FavoritePicksSection } from "./sections/FavoritePicksSection";
import { Product } from "@/services/productService";

async function getProducts(): Promise<Product[]> {
  try {
    const rawBaseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8085";
    const baseUrl = rawBaseUrl.replace(/\/api\/?$/, "").replace(/\/+$/, "");
    // Fetch some products for the homepage, maybe limit or specific type?
    // For now, fetch all courses.
    const res = await fetch(`${baseUrl}/api/products?type=COURSE`, {
      next: { revalidate: 60 }
    });
    if (!res.ok) {
      console.error("Failed to fetch products:", res.statusText);
      return [];
    }
    const data: Product[] = await res.json();
    return data.filter((product) => product.status === "PUBLISHED");
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

export default async function Home() {
  const products = await getProducts();

  return (
    <div className="flex flex-col gap-20 pb-20">
      <HeroSection />
      <CategoriesSection />
      <StatsSection />
      <FeaturedSection />
      <FavoritePicksSection products={products} />
    </div>
  );
}
