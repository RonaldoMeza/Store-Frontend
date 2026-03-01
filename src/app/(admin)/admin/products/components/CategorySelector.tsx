"use client";

import { UseFormReturn, Controller } from "react-hook-form";
import { Input } from "@/shared/ui/input";
import { Textarea } from "@/shared/ui/textarea";
import { Label } from "@/shared/ui/label";
import { Checkbox } from "@/shared/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/shared/ui/card";
import { Category } from "@/services/categoryService";
import Link from "next/link";
import { ProductFormValues } from "../product.schema";

interface CategorySelectorProps {
  form: UseFormReturn<ProductFormValues>;
  categories: Category[];
}

export function CategorySelector({ form, categories }: CategorySelectorProps) {
  const { control } = form;

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Categorías</CardTitle>
        <CardDescription>
          Selecciona las categorías a las que pertenece este producto.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
          {categories.length === 0 ? (
            <p className="text-sm text-gray-500 text-center py-4">
              No hay categorías. <Link href="/admin/categories/new" className="text-blue-600 hover:underline">Crear una</Link>.
            </p>
          ) : (
            <Controller
              control={control}
              name="categoryIds"
              render={({ field }) => (
                <div className="space-y-2">
                  {categories.map((category) => (
                    <div key={category.id} className="flex items-center space-x-2 p-2 rounded hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors">
                      <Checkbox 
                        id={`cat-${category.id}`} 
                        checked={field.value.includes(category.id)}
                        onCheckedChange={(checked) => {
                          const newValue = checked 
                            ? [...field.value, category.id]
                            : field.value.filter((id) => id !== category.id);
                          field.onChange(newValue);
                        }}
                      />
                      <Label 
                        htmlFor={`cat-${category.id}`} 
                        className="flex-1 cursor-pointer font-normal"
                      >
                        {category.name}
                        {category.parentId && (
                          <span className="ml-2 text-xs text-gray-400">
                            (Subcategoría)
                          </span>
                        )}
                      </Label>
                    </div>
                  ))}
                </div>
              )}
            />
          )}
        </div>
      </CardContent>
    </Card>
  );
}
