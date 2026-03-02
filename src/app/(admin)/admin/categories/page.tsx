"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/shared/ui/button";
import { 
  FolderPlus, 
  Pencil, 
  Folder, 
  Hash, 
  AlignLeft,
  Eye 
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/ui/table";
import { categoryAdminService, AdminCategory } from "@/services/categoryService";
import { toast } from "sonner";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/ui/tooltip";

import { Skeleton } from "@/shared/ui/skeleton";

export default function CategoriesPage() {
  const [categories, setCategories] = useState<AdminCategory[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const data = await categoryAdminService.getCategories();
      setCategories(data);
    } catch (error) {
      console.error("Failed to load categories", error);
      toast.error("Failed to load categories");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
            <Folder className="h-6 w-6 text-blue-600" />
            Categories
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Organize your products into categories.</p>
        </div>
        <Link href="/admin/categories/new">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">
            <FolderPlus className="mr-2 h-4 w-4" /> Add Category
          </Button>
        </Link>
      </div>

      {isLoading ? (
        <div className="rounded-md border bg-white dark:bg-zinc-950 shadow-sm">
          <div className="p-4 space-y-4">
            <div className="flex items-center space-x-4 border-b pb-4 mb-4">
              <Skeleton className="h-4 w-[220px]" />
              <Skeleton className="h-4 w-[200px]" />
              <Skeleton className="h-4 flex-1" />
              <Skeleton className="h-4 w-[100px]" />
            </div>
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center justify-between py-2">
                <div className="flex items-center gap-4 w-[250px]">
                  <Skeleton className="h-5 w-5 rounded-md" /> {/* Icon */}
                  <div className="space-y-2 flex-1">
                    <Skeleton className="h-4 w-3/4" />
                    {/* Badge placeholder */}
                    <Skeleton className="h-3 w-1/2 rounded-full" />
                  </div>
                </div>
                
                {/* Slug */}
                <Skeleton className="h-4 w-[150px] mx-4" />
                
                {/* Description */}
                <div className="flex-1 mx-4 space-y-2">
                  <Skeleton className="h-3 w-full" />
                  <Skeleton className="h-3 w-3/4" />
                </div>
                
                {/* Actions */}
                <div className="flex gap-2 w-[100px] justify-end">
                  <Skeleton className="h-8 w-8 rounded-md" />
                  <Skeleton className="h-8 w-8 rounded-md" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : categories.length === 0 ? (
        <div className="flex items-center justify-center h-[60vh] rounded-lg border border-dashed border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900/50">
          <div className="text-center">
            <h3 className="mt-2 text-sm font-semibold text-gray-900 dark:text-white">No categories</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Create categories to organize your store.</p>
          </div>
        </div>
      ) : (
        <div className="rounded-md border bg-white dark:bg-zinc-950 shadow-sm">
          <Table>
            <TableHeader className="bg-gray-50 dark:bg-zinc-900">
              <TableRow>
                <TableHead className="w-[300px]">
                  <div className="flex items-center gap-2">
                    <Folder className="h-4 w-4 text-gray-500" />
                    Nombre
                  </div>
                </TableHead>
                <TableHead>
                  <div className="flex items-center gap-2">
                    <Hash className="h-4 w-4 text-gray-500" />
                    Slug
                  </div>
                </TableHead>
                <TableHead>
                  <div className="flex items-center gap-2">
                    <AlignLeft className="h-4 w-4 text-gray-500" />
                    Descripción
                  </div>
                </TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {categories.map((category) => (
                <TableRow key={category.id} className="hover:bg-gray-50 dark:hover:bg-zinc-900/50 transition-colors">
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-2">
                      <span>{category.name}</span>
                      {category.parentId && (
                        <span className="ml-2 inline-flex items-center rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-800 dark:bg-zinc-800 dark:text-gray-200">
                          Subcategory
                        </span>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-gray-500 font-mono text-xs">{category.slug}</TableCell>
                  <TableCell className="text-muted-foreground max-w-[300px] truncate">
                    {category.description || "-"}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button 
                            variant="ghost" 
                            size="icon"
                            className="h-8 w-8 text-blue-600 transition-all ease-in-out active:scale-90 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                            onClick={() => console.log('View details', category)}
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
                            className="h-8 w-8 text-orange-500 transition-all ease-in-out active:scale-90 hover:text-orange-600 hover:bg-orange-50 dark:hover:bg-orange-900/20"
                            onClick={() => router.push(`/admin/categories/${category.id}/edit`)}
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
    </div>
  );
}
