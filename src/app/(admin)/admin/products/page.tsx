"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/shared/ui/button";
import { 
  Plus, 
  Eye, 
  Package, 
  Image as ImageIcon, 
  Layers, 
  Activity, 
  DollarSign, 
  Hash, 
  Pencil,
  Coins
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/ui/table";
import { Badge } from "@/shared/ui/badge";
import { productAdminService, AdminProduct } from "@/services/productService";
import { ProductDetailsDialog } from "./components/ProductDetailsDialog";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/ui/tooltip";
import { 
  ProductStatus,
  ProductType,
  statusLabelMap,
  statusClassMap,
  typeLabelMap
} from "@/services/product.constants";

import { Skeleton } from "@/shared/ui/skeleton";

export default function ProductsPage() {
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<AdminProduct | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await productAdminService.getProducts();
        setProducts(data);
      } catch (error) {
        console.error("Failed to load products", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'decimal',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(price);
  };
  const currencyLabel = (c: string) => (c === 'USD' ? 'Dólares' : c === 'PEN' ? 'Soles' : c);

  const handleViewDetails = (product: AdminProduct) => {
    setSelectedProduct(product);
    setIsDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
            <Package className="h-6 w-6 text-blue-600" />
            Productos
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Administra tu inventario de productos.</p>
        </div>
        <Link href="/admin/products/new">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">
            <Plus className="mr-2 h-4 w-4" /> Agregar Producto
          </Button>
        </Link>
      </div>

      {isLoading ? (
        <div className="rounded-md border bg-white dark:bg-zinc-950 shadow-sm">
          <div className="p-4 space-y-4">
            <div className="flex justify-between items-center space-x-4 border-b pb-4 mb-4">
              <Skeleton className="h-4 w-[210px]" />
              <Skeleton className="h-4 w-[100px]" />
              <Skeleton className="h-4 w-[100px]" />
              <Skeleton className="h-4 w-[100px]" />
              <Skeleton className="h-4 w-[100px]" />
              <Skeleton className="h-4 w-[100px]" />

            </div>
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex justify-between items-center py-2">
                <div className="flex items-center gap-4 py-2 w-[210px]">
                   {/* Name and slug */}
                  <div className="space-y-2 flex-1 max-w-[210px]">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-3 w-[150px]" />
                  </div>
                </div>
                
                {/* Image */}
                <Skeleton className="h-12 w-12 rounded-lg shrink-0" />

                {/* Type */}
                <Skeleton className="h-6 w-16 rounded-full mx-2" />
                
                {/* Status */}
                <Skeleton className="h-6 w-20 rounded-full mx-2" />
                
               
                
                

                {/* Stock */}
                <Skeleton className="h-4 w-12 mx-2" />
                
                {/* Actions */}
                <div className="flex gap-2">
                  <Skeleton className="h-8 w-8 rounded-md" />
                  <Skeleton className="h-8 w-8 rounded-md" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : products.length === 0 ? (
        <div className="flex items-center justify-center h-[60vh] rounded-lg border border-dashed border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900/50">
          <div className="text-center">
            <h3 className="mt-2 text-sm font-semibold text-gray-900 dark:text-white">No hay productos</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Agrega productos para comenzar a vender.</p>
          </div>
        </div>
      ) : (
        <div className="rounded-md border bg-white dark:bg-zinc-950 shadow-sm">
          <Table>
            <TableHeader className="bg-gray-50 dark:bg-zinc-900">
              <TableRow>
                <TableHead className="w-[300px]">
                  <div className="flex items-center gap-2">
                    <Package className="h-4 w-4 text-gray-500" />
                    Nombre
                  </div>
                </TableHead>
                <TableHead className="">
                  <div className="flex justify-center items-center gap-2">
                    <ImageIcon className="h-4 w-4 text-gray-500" />
                    Imagen
                  </div>
                </TableHead>
                <TableHead>
                  <div className="flex justify-center items-center gap-2">
                    <Layers className="h-4 w-4 text-gray-500" />
                    Tipo
                  </div>
                </TableHead>
                <TableHead>
                  <div className="flex justify-center items-center gap-2">
                    <Activity className="h-4 w-4 text-gray-500" />
                    Estado
                  </div>
                </TableHead>
                <TableHead>
                  <div className="flex justify-center items-center gap-2">
                    <DollarSign className="h-4 w-4 text-gray-500" />
                    Precio
                  </div>
                </TableHead>
                <TableHead>
                  <div className="flex justify-center items-center gap-2">
                    <Coins className="h-4 w-4 text-gray-500" />
                    Moneda
                  </div>
                </TableHead>
                <TableHead>
                  <div className="flex justify-center items-center gap-2">
                    <Hash className="h-4 w-4 text-gray-500" />
                    Stock
                  </div>
                </TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product.id} className="hover:bg-gray-100 dark:hover:bg-zinc-900/100 transition-colors ">
                  <TableCell className="font-medium">
                    <div className="flex flex-col">
                      <span className="font-semibold text-gray-900 dark:text-gray-100">{product.name}</span>
                      <span className="text-xs text-gray-500">{product.slug}</span>
                    </div>
                  </TableCell>
                  <TableCell className="flex items-center justify-center">
                    <div className="relative h-10 w-10 overflow-hidden rounded-md border border-gray-200 dark:border-zinc-800">
                      <Image
                        src={product.imageUrl || "https://placehold.co/100x100"}
                        alt={product.name}
                        fill
                        sizes="40px"
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge variant="outline">
                      {typeLabelMap[product.type as ProductType]}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge className={statusClassMap[product.status as ProductStatus]} variant="outline">
                      {statusLabelMap[product.status as ProductStatus]}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-medium text-center">
                    {formatPrice(product.price)}
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge variant="secondary" className="font-mono">
                      {currencyLabel(product.currency as string)}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center">
                    {product.stock == null ? (
                      <span className="text-gray-400">N/A</span>
                    ) : (
                      <span
                        className={
                          product.stock < 10 ? "text-red-600 font-bold" : ""
                        }
                      >
                        {product.stock}
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button 
                            variant="ghost" 
                            size="icon"
                            className="h-8 w-8 text-blue-600 transition-all ease-in-out active:scale-90 hover:text-blue-700 hover:bg-blue-100 dark:hover:bg-blue-900/20"
                            onClick={() => handleViewDetails(product)}
                          >
                            <Eye className="h-4 w-4" />
                            <span className="sr-only">Ver detalles</span>
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent className="bg-blue-500 text-blue-500">
                          <span className="text-white">Ver detalles</span>
                        </TooltipContent>
                      </Tooltip>
                      
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button 
                            variant="ghost" 
                            size="icon"
                            className="h-8 w-8 text-orange-500 transition-all ease-in-out active:scale-90 hover:text-orange-600 hover:bg-orange-100 dark:hover:bg-orange-900/20"
                            onClick={() => router.push(`/admin/products/${product.id}/edit`)}
                          >
                            <Pencil className="h-4 w-4" />
                            <span className="sr-only">Editar</span>
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent className="bg-orange-500 text-orange-500">
                          <span className="text-white">Editar</span>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <ProductDetailsDialog 
        key={selectedProduct ? selectedProduct.id : 'empty'}
        open={isDialogOpen} 
        onOpenChange={setIsDialogOpen} 
        product={selectedProduct} 
      />
    </div>
  );
}
