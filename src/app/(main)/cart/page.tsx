"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Trash2, ArrowLeft, MapPin } from "lucide-react";
import { Button } from "@/shared/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import { Separator } from "@/shared/ui/separator";

export default function CartPage() {
  const [showAddress, setShowAddress] = React.useState(false);

  // Mock data as per request
  const products = [
    {
      id: 1,
      name: "Running Shoes",
      description: [
        "Lightweight and comfortable",
        "Breathable mesh upper",
        "Ideal for jogging and casual wear",
      ],
      offerPrice: 200,
      price: 250,
      quantity: 1,
      size: 42,
      image:
        "https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/card/productImage.png",
      category: "Footwear",
    },
    {
      id: 2,
      name: "Running Shoes",
      description: [
        "Lightweight and comfortable",
        "Breathable mesh upper",
        "Ideal for jogging and casual wear",
      ],
      offerPrice: 200,
      price: 250,
      quantity: 1,
      size: 42,
      image:
        "https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/card/productImage2.png",
      category: "Footwear",
    },
    {
      id: 3,
      name: "Running Shoes",
      description: [
        "Lightweight and comfortable",
        "Breathable mesh upper",
        "Ideal for jogging and casual wear",
      ],
      offerPrice: 200,
      price: 250,
      quantity: 1,
      size: 42,
      image:
        "https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/card/productImage3.png",
      category: "Footwear",
    },
  ];

  return (
    <div className="container mx-auto px-8 py-16">
      <div className="flex flex-col gap-10 lg:flex-row">
        {/* Cart Items Section */}
        <div className="flex-1">
          <h1 className="mb-6 text-3xl font-medium">
            Shopping Cart <span className="text-sm text-primary">3 Items</span>
          </h1>

          {/* Table Header */}
          <div className="hidden grid-cols-[2fr_1fr_1fr] border-b pb-3 text-base font-medium text-muted-foreground md:grid">
            <p className="text-left">Product Details</p>
            <p className="text-center">Subtotal</p>
            <p className="text-center">Action</p>
          </div>

          <div className="space-y-6 md:space-y-0">
            {products.map((product) => (
              <div
                key={product.id}
                className="grid grid-cols-1 items-center gap-4 border-b py-6 text-sm font-medium text-muted-foreground md:grid-cols-[2fr_1fr_1fr] md:gap-0 md:text-base"
              >
                {/* Product Info */}
                <div className="flex items-center gap-4 md:gap-6">
                  <div className="relative flex h-24 w-24 flex-shrink-0 items-center justify-center overflow-hidden rounded border bg-gray-100">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-foreground md:text-base">
                      {product.name}
                    </p>
                    <div className="mt-1 space-y-1 text-sm font-normal text-muted-foreground">
                      <p>
                        Size: <span>{product.size || "N/A"}</span>
                      </p>
                      <div className="flex items-center gap-2">
                        <p>Qty:</p>
                        <Select defaultValue={String(product.quantity)}>
                          <SelectTrigger className="h-8 w-16">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {[1, 2, 3, 4, 5].map((num) => (
                              <SelectItem key={num} value={String(num)}>
                                {num}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Subtotal */}
                <p className="text-left text-lg font-medium text-foreground md:text-center">
                  ${product.offerPrice * product.quantity}
                </p>

                {/* Action */}
                <div className="flex justify-end md:justify-center">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                  >
                    <Trash2 className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <Link href="/courses">
            <Button
              variant="ghost"
              className="group mt-8 gap-2 pl-0 text-primary hover:bg-transparent hover:text-primary/80"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Continue Shopping
            </Button>
          </Link>
        </div>

        {/* Order Summary Section */}
        <div className="h-fit w-full rounded-lg border bg-gray-50/50 p-6 dark:bg-zinc-900/50 lg:w-[380px] lg:mt-16">
          <h2 className="text-xl font-medium">Order Summary</h2>
          <Separator className="my-5" />

          <div className="mb-6">
            <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
              Delivery Address
            </p>
            <div className="relative mt-2 flex items-start justify-between">
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0" />
                <p>No address found</p>
              </div>
              <button
                onClick={() => setShowAddress(!showAddress)}
                className="text-sm font-medium text-primary hover:underline"
              >
                Change
              </button>

              {showAddress && (
                <div className="absolute top-8 z-10 w-full rounded-md border bg-background p-1 shadow-md animate-in fade-in zoom-in-95 duration-200">
                  <div
                    onClick={() => setShowAddress(false)}
                    className="cursor-pointer rounded-sm px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  >
                    New York, USA
                  </div>
                  <div
                    onClick={() => setShowAddress(false)}
                    className="cursor-pointer rounded-sm px-3 py-2 text-center text-sm font-medium text-primary hover:bg-primary/10"
                  >
                    Add address
                  </div>
                </div>
              )}
            </div>

            <p className="mt-6 text-sm font-medium uppercase tracking-wide text-muted-foreground">
              Payment Method
            </p>

            <Select defaultValue="COD">
              <SelectTrigger className="mt-2 w-full bg-background">
                <SelectValue placeholder="Select payment method" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="COD">Cash On Delivery</SelectItem>
                <SelectItem value="Online">Online Payment</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Separator />

          <div className="mt-4 space-y-3 text-sm text-muted-foreground">
            <div className="flex justify-between">
              <span>Price</span>
              <span className="font-medium text-foreground">$600.00</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping Fee</span>
              <span className="font-medium text-green-600">Free</span>
            </div>
            <div className="flex justify-between">
              <span>Tax (2%)</span>
              <span className="font-medium text-foreground">$12.00</span>
            </div>
            <div className="mt-3 flex justify-between text-lg font-semibold text-foreground">
              <span>Total Amount:</span>
              <span>$612.00</span>
            </div>
          </div>

          <Button className="mt-6 w-full py-6 text-base font-semibold">
            Place Order
          </Button>
        </div>
      </div>
    </div>
  );
}
