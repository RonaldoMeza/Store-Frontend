import { CourseDetailView } from "@/courses/CourseDetailView";
import { PublicProduct } from "@/services/productService";
import { notFound } from "next/navigation";

async function getProduct(slug: string): Promise<PublicProduct | null> {
  try {
    const rawBaseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8085";
    const baseUrl = rawBaseUrl.replace(/\/api\/?$/, "").replace(/\/+$/, "");
    const res = await fetch(`${baseUrl}/api/products/${slug}`, {
      cache: 'no-store'
    });
    if (!res.ok) {
      if (res.status === 404) return null;
      console.error("Failed to fetch product:", res.statusText);
      return null;
    }
    return res.json();
  } catch (error) {
    console.error("Error fetching product:", error);
    return null;
  }
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  
  if (!product) {
    notFound();
  }

  return <CourseDetailView product={product} />;
}
