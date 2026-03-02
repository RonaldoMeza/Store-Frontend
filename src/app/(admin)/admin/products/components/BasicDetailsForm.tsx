"use client";

import { UseFormReturn, Controller } from "react-hook-form";
import { Input } from "@/shared/ui/input";
import { Textarea } from "@/shared/ui/textarea";
import { Label } from "@/shared/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/shared/ui/card";
import { ProductFormValues } from "../product.schema";
import { CourseDetailsForm } from "./CourseDetailsForm";

interface BasicDetailsFormProps {
  form: UseFormReturn<ProductFormValues>;
  isEditing?: boolean;
}

export function BasicDetailsForm({ form, isEditing = true }: BasicDetailsFormProps) {
  const { register, control, watch, setValue, formState: { errors } } = form;
  const typeValue = watch("type");

  const handleTypeChange = (value: "COURSE" | "DIGITAL" | "PHYSICAL") => {
    setValue("type", value);
    if (value !== "PHYSICAL") {
      setValue("stock", null);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Detalles Básicos</CardTitle>
          <CardDescription>
            Información del producto y precios.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nombre*</Label>
            <Input 
              id="name" 
              placeholder="Ej: Curso completo de React" 
              {...register("name")} 
            />
            {errors.name && (
              <p className="text-sm text-red-500">{errors.name.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="slug">Slug (Auto-generado)</Label>
            <Input 
              id="slug" 
              readOnly={isEditing}
              className="bg-gray-100 text-gray-500 dark:bg-zinc-800"
              {...register("slug")} 
            />
            <p className="text-xs text-gray-500">
              Versión amigable para URL del nombre. Se genera automáticamente.
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Descripción</Label>
            <Textarea 
              id="description" 
              placeholder="Descripción del producto..." 
              className="min-h-[120px]"
              {...register("description")} 
            />
            {errors.description && (
              <p className="text-sm text-red-500">{errors.description.message}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="currency">Moneda*</Label>
              <Controller
                control={control}
                name="currency"
                render={({ field }) => (
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <SelectTrigger id="currency">
                      <SelectValue placeholder="Selecciona moneda" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="USD">Dólares</SelectItem>
                      <SelectItem value="PEN">Soles</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="price">Precio*</Label>
              <Input 
                id="price" 
                type="number" 
                step="1" 
                min="0"
                placeholder="0" 
                {...register("price")} 
              />
              {errors.price && (
                <p className="text-sm text-red-500">{errors.price.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="stock">{typeValue === "PHYSICAL" ? "Stock*" : "Stock"}</Label>
            <Input 
              id="stock" 
              type="number" 
              min="0"
              placeholder="0" 
              disabled={typeValue !== "PHYSICAL"}
              className={typeValue !== "PHYSICAL" ? "bg-gray-100 dark:bg-zinc-800" : ""}
              {...register("stock")} 
            />
            {typeValue === "PHYSICAL" && errors.stock && (
              <p className="text-sm text-red-500">{errors.stock.message}</p>
            )}
          </div>

          <div className="space-y-2">
              <Label htmlFor="status">Estado*</Label>
              <Controller
                control={control}
                name="status"
                render={({ field }) => (
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <SelectTrigger id="status">
                      <SelectValue placeholder="Selecciona estado" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="DRAFT">Borrador</SelectItem>
                      <SelectItem value="PUBLISHED">Publicado</SelectItem>
                      <SelectItem value="ARCHIVED">Archivado</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Imagen y Tipo</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="imageUrl">URL de Imagen</Label>
            <Input 
              id="imageUrl" 
              placeholder="https://example.com/image.jpg" 
              {...register("imageUrl")} 
            />
            {errors.imageUrl && (
              <p className="text-sm text-red-500">{errors.imageUrl.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="type">Tipo de Producto*</Label>
            <Controller
              control={control}
              name="type"
              render={({ field }) => (
                <Select 
                  onValueChange={(value) => handleTypeChange(value as "COURSE" | "DIGITAL" | "PHYSICAL")} 
                  defaultValue={field.value} 
                  disabled={isEditing}
                >
                  <SelectTrigger id="type">
                    <SelectValue placeholder="Tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="COURSE">Curso Online</SelectItem>
                    <SelectItem value="DIGITAL">Producto Digital</SelectItem>
                    <SelectItem value="PHYSICAL">Producto Físico</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>

          {typeValue === "COURSE" && (
            <CourseDetailsForm form={form} />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
