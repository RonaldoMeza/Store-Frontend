"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm, Controller, Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Loader2, ArrowLeft, Save } from "lucide-react";
import { Button } from "@/shared/ui/button";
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
import { toast } from "sonner";
import { productService } from "@/services/productService";
import { categoryService, Category } from "@/services/categoryService";
import Link from "next/link";
import { slugify } from "@/lib/utils";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  slug: z.string(),
  description: z.string().optional(),
  price: z.coerce.number().min(0, "Price must be positive"),
  currency: z.enum(["USD", "PEN"]),
  type: z.enum(["COURSE", "DIGITAL", "PHYSICAL"]),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]),
  stock: z.coerce.number().min(0, "Stock must be positive").optional().nullable(),
  imageUrl: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  categoryIds: z.array(z.string()).default([]),
  courseDetails: z.object({
    level: z.enum(["BASIC", "INTERMEDIATE", "ADVANCED"]),
    languageCode: z.string().min(2, "Language code is required"),
    totalLessons: z.coerce.number().min(0, "Must be non-negative").optional().nullable(),
    totalDurationMinutes: z.coerce.number().min(0, "Must be non-negative").optional().nullable(),
    requirements: z.string().optional(),
    whatYouWillLearn: z.string().optional(),
    targetAudience: z.string().optional(),
    previewVideoAssetId: z.string().optional(),
  }).optional(),
}).superRefine((val, ctx) => {
  if (val.type === "COURSE") {
    if (!val.courseDetails) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["courseDetails"], message: "Course details are required" });
      return;
    }
    if (!val.courseDetails.level) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["courseDetails", "level"], message: "Level is required" });
    }
    if (!val.courseDetails.languageCode || val.courseDetails.languageCode.trim() === "") {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["courseDetails", "languageCode"], message: "Language code is required" });
    }
  }
});

type FormValues = z.infer<typeof formSchema>;

export default function NewProductPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema) as unknown as Resolver<FormValues>,
    defaultValues: {
      name: "",
      slug: "",
      description: "",
      price: 0,
      currency: "USD",
      stock: null,
      type: "COURSE",
      status: "DRAFT",
      imageUrl: "",
      categoryIds: [],
      courseDetails: undefined,
    },
  });

  const nameValue = watch("name");
  const typeValue = watch("type");

  useEffect(() => {
    if (nameValue) {
      setValue("slug", slugify(nameValue));
    }
  }, [nameValue, setValue]);

  // Reset stock when type changes to non-physical
  useEffect(() => {
    if (typeValue !== "PHYSICAL") {
      setValue("stock", null);
    }
  }, [typeValue, setValue]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await categoryService.getCategories();
        setCategories(data);
      } catch (error) {
        console.error("Failed to load categories", error);
        toast.error("Failed to load categories");
      }
    };
    fetchCategories();
  }, []);

  const onSubmit = async (values: FormValues) => {
    setIsLoading(true);
    try {
      const payload: any = {
        name: values.name,
        description: values.description || undefined,
        price: values.price,
        currency: values.currency,
        stock: values.stock ?? undefined,
        imageUrl: values.imageUrl || undefined,
        type: values.type,
        status: values.status,
        categoryIds: values.categoryIds,
      };
      if (values.type === "COURSE" && values.courseDetails) {
        payload.courseDetails = {
          level: values.courseDetails.level,
          languageCode: values.courseDetails.languageCode,
          totalLessons: values.courseDetails.totalLessons ?? null,
          totalDurationMinutes: values.courseDetails.totalDurationMinutes ?? null,
          requirements: values.courseDetails.requirements || null,
          whatYouWillLearn: values.courseDetails.whatYouWillLearn || null,
          targetAudience: values.courseDetails.targetAudience || null,
          previewVideoAssetId: values.courseDetails.previewVideoAssetId || null,
        };
      }
      await productService.createProduct(payload);
      toast.success("Product created successfully");
      router.push("/admin/products");
    } catch (error) {
      console.error(error);
      toast.error("Failed to create product");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-4">
        <Link href="/admin/products">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Crear Producto</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Agrega un nuevo producto a tu tienda.</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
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
                  readOnly
                  disabled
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
                <p className="text-xs text-gray-500">
                  Proporciona un enlace directo a la imagen del producto.
                </p>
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
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <SelectTrigger id="type">
                        <SelectValue placeholder="Selecciona tipo" />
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
                <div className="space-y-6 pt-4 border-t">
                  <div className="space-y-2">
                    <Label htmlFor="course-level">Nivel del Curso*</Label>
                    <Controller
                      control={control}
                      name="courseDetails.level"
                      render={({ field }) => (
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <SelectTrigger id="course-level">
                            <SelectValue placeholder="Selecciona nivel" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="BASIC">Básico</SelectItem>
                            <SelectItem value="INTERMEDIATE">Intermedio</SelectItem>
                            <SelectItem value="ADVANCED">Avanzado</SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    />
                    {errors.courseDetails?.level && (
                      <p className="text-sm text-red-500">{errors.courseDetails.level.message as string}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="languageCode">Idioma*</Label>
                    <Controller
                      control={control}
                      name="courseDetails.languageCode"
                      render={({ field }) => (
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <SelectTrigger id="languageCode">
                            <SelectValue placeholder="Selecciona idioma" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="es">Español</SelectItem>
                            <SelectItem value="en">Inglés</SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    />
                    {errors.courseDetails?.languageCode && (
                      <p className="text-sm text-red-500">{errors.courseDetails.languageCode.message as string}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="totalLessons">Total de Lecciones</Label>
                      <Input
                        id="totalLessons"
                        type="number"
                        min="0"
                        placeholder="0"
                        {...register("courseDetails.totalLessons")}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="totalDurationMinutes">Duración Total (min)</Label>
                      <Input
                        id="totalDurationMinutes"
                        type="number"
                        min="0"
                        placeholder="0"
                        {...register("courseDetails.totalDurationMinutes")}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="requirements">Requisitos</Label>
                    <Textarea
                      id="requirements"
                      placeholder="Prerrequisitos o requisitos"
                      className="min-h-[100px]"
                      {...register("courseDetails.requirements")}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="whatYouWillLearn">Aprenderás</Label>
                    <Textarea
                      id="whatYouWillLearn"
                      placeholder="Resultados de aprendizaje"
                      className="min-h-[100px]"
                      {...register("courseDetails.whatYouWillLearn")}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="targetAudience">Público Objetivo</Label>
                    <Textarea
                      id="targetAudience"
                      placeholder="Para quién es este curso"
                      className="min-h-[100px]"
                      {...register("courseDetails.targetAudience")}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="previewVideoAssetId">ID de Video de Previsualización</Label>
                    <Input
                      id="previewVideoAssetId"
                      placeholder="Identificador de asset"
                      {...register("courseDetails.previewVideoAssetId")}
                    />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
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
        </div>
      </div>

      <div className="flex justify-end gap-4 pb-8">
        <Button variant="outline" type="button" onClick={() => router.back()}>
          Cancelar
        </Button>
        <Button onClick={handleSubmit(onSubmit)} disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Guardando...
            </>
          ) : (
            <>
              <Save className="mr-2 h-4 w-4" />
              Crear Producto
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
