"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useForm, Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, ArrowLeft, Save } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { toast } from "sonner";
import { productAdminService, AdminProduct } from "@/services/productService";
import { categoryAdminService, AdminCategory } from "@/services/categoryService";
import Link from "next/link";

import { slugify } from "@/lib/utils";
import { productSchema, ProductFormValues } from "../../product.schema";
import { BasicDetailsForm } from "../../components/BasicDetailsForm";
import { CategorySelector } from "../../components/CategorySelector";

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const id = params?.id;
  const [isLoading, setIsLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [categories, setCategories] = useState<AdminCategory[]>([]);
  const [product, setProduct] = useState<AdminProduct | null>(null);

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema) as unknown as Resolver<ProductFormValues>,
    defaultValues: {
      name: "",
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

  const { handleSubmit, reset, setValue, watch } = form;
  const nameValue = watch("name");

  useEffect(() => {
    if (nameValue) {
      setValue("slug", slugify(nameValue));
    }
  }, [nameValue, setValue]);

  useEffect(() => {
    const load = async () => {
      try {
        const [cats, prod] = await Promise.all([
          categoryAdminService.getCategories(),
          id ? productAdminService.getProductById(id) : Promise.resolve(null),
        ]);
        setCategories(cats);
        if (prod) {
          setProduct(prod);
          reset({
            name: prod.name,
            slug: prod.slug,
            description: prod.description || "",
            price: prod.price,
            currency: prod.currency as "USD" | "PEN",
            stock: prod.stock ?? null,
            type: prod.type as "COURSE" | "DIGITAL" | "PHYSICAL",
            status: prod.status as "DRAFT" | "PUBLISHED" | "ARCHIVED",
            imageUrl: prod.imageUrl || "",
            categoryIds: (prod.categories || []).map((c) => c.id),
            courseDetails:
              prod.type === "COURSE" && prod.courseDetails
                ? {
                  level: (prod.courseDetails.level || "BASIC") as
                    | "BASIC"
                    | "INTERMEDIATE"
                    | "ADVANCED",
                  languageCode: prod.courseDetails.languageCode || "",
                  totalLessons: prod.courseDetails.totalLessons ?? null,
                  totalDurationMinutes:
                    prod.courseDetails.totalDurationMinutes ?? null,
                  requirements: prod.courseDetails.requirements || "",
                  whatYouWillLearn: prod.courseDetails.whatYouWillLearn || "",
                  targetAudience: prod.courseDetails.targetAudience || "",
                  previewVideoAssetId:
                    prod.courseDetails.previewVideoAssetId || "",
                }
                : undefined,
          });
        }
      } catch (e) {
        console.error(e);
        toast.error("Failed to load product");
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, [id, reset, router]);

  const onSubmit = async (values: ProductFormValues) => {
    if (!product) return;
    setSaving(true);
    try {
      const payload: Parameters<typeof productAdminService.updateProduct>[1] = {
        name: values.name,
        slug: values.slug,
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
      await productAdminService.updateProduct(product.id, payload);
      toast.success("Product updated");
      router.push("/admin/products");
    } catch (error) {
      console.error(error);
      toast.error("Failed to update product");
    } finally {
      setSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="p-8">
        <p className="text-sm text-red-600">Product not found</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-4">
        <Link href="/admin/products">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            Editar Producto
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Actualiza la información del producto.
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-6">
          <BasicDetailsForm form={form} />
        </div>

        <div className="space-y-6">
          <CategorySelector form={form} categories={categories} />
        </div>
      </div>

      <div className="flex justify-end gap-4 pb-8">
        <Button variant="outline" type="button" onClick={() => router.back()}>
          Cancelar
        </Button>
        <Button onClick={handleSubmit(onSubmit)} disabled={saving}>
          {saving ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Guardando...
            </>
          ) : (
            <>
              <Save className="mr-2 h-4 w-4" />
              Guardar Cambios
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
