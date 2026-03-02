"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, ChevronRight } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { Separator } from "@/shared/ui/separator";
import { PublicProduct } from "@/services/productService";

interface CourseDetailViewProps {
  product: PublicProduct;
}

export function CourseDetailView({ product }: CourseDetailViewProps) {
  const [selectedImage, setSelectedImage] = React.useState(0);

  // Use product image and some placeholders
  const images = [
    product.imageUrl || "https://placehold.co/600x400",
    "https://placehold.co/600x400?text=Image+2",
    "https://placehold.co/600x400?text=Image+3",
    "https://placehold.co/600x400?text=Image+4",
  ];

  return (
    <div className="container mx-auto px-6 py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground">
          Home
        </Link>
        <ChevronRight className="h-4 w-4" />
        <Link href="/courses" className="hover:text-foreground">
          Courses
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="font-medium text-primary">{product.name}</span>
      </nav>

      <div className="mt-8 flex flex-col gap-10 lg:flex-row lg:gap-16">
        {/* Product Images */}
        <div className="flex flex-col-reverse gap-4 md:flex-row lg:w-1/2">
          {/* Thumbnails */}
          <div className="flex gap-4 overflow-x-auto md:flex-col md:overflow-visible">
            {images.map((img, index) => (
              <div
                key={`${img}-${index}`}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    setSelectedImage(index);
                  }
                }}
                className={`relative h-20 w-20 flex-shrink-0 cursor-pointer overflow-hidden rounded-lg border transition-all ${selectedImage === index
                    ? "border-primary ring-2 ring-primary/20"
                    : "border-border hover:border-primary/50"
                  }`}
                onClick={() => setSelectedImage(index)}
              >
                <Image
                  src={img}
                  alt={`Thumbnail ${index + 1}`}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          {/* Main Image */}
          <div className="relative aspect-square w-full overflow-hidden rounded-xl border bg-gray-50 dark:bg-zinc-900 md:aspect-[4/3] lg:aspect-auto lg:flex-1">
            <Image
              src={images[selectedImage]}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 hover:scale-105"
              priority
            />
          </div>
        </div>

        {/* Product Details */}
        <div className="flex flex-col lg:w-1/2">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {product.name}
          </h1>

          <div className="mt-4 flex items-center gap-4">
            <div className="flex items-center gap-0.5 text-primary">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-5 w-5 ${i < 4 ? "fill-primary" : "fill-primary/20"}`}
                />
              ))}
            </div>
            <span className="text-sm font-medium text-muted-foreground">
              (4.8 reviews)
            </span>
          </div>

          <div className="mt-6 flex items-baseline gap-4">
            <span className="text-3xl font-bold text-foreground">
              {product.currency} {product.price.toFixed(2)}
            </span>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            (inclusive of all taxes)
          </p>

          <Separator className="my-8" />

          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold">About this Course</h3>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                {product.description}
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold">What you&apos;ll learn</h3>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                (Learning objectives not available in API yet)
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button
              variant="outline"
              size="lg"
              className="w-full text-base font-semibold sm:w-1/2"
            >
              Add to Cart
            </Button>
            <Button size="lg" className="w-full text-base font-semibold sm:w-1/2">
              Buy Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
