import { CoursesPage } from "@/courses/CoursesPage";
import { PublicProduct } from "@/services/productService";

async function getProducts(): Promise<PublicProduct[]> {
  try {
    const rawBaseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8085";
    const baseUrl = rawBaseUrl.replace(/\/api\/?$/, "").replace(/\/+$/, "");
    const res = await fetch(`${baseUrl}/api/products?type=COURSE`, {
      cache: 'no-store'
    });
    if (!res.ok) {
      console.error("Failed to fetch products:", res.statusText);
      return [];
    }
    const data: PublicProduct[] = await res.json();
    return data;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

export default async function Page() {
  const products = await getProducts();
  return <CoursesPage products={products} />;
}
