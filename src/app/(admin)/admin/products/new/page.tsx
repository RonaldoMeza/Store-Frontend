"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm, Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, ArrowLeft, Save } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { toast } from "sonner";
import { productAdminService } from "@/services/productService";
import { categoryAdminService, AdminCategory } from "@/services/categoryService";
import Link from "next/link";
import { slugify } from "@/lib/utils";
import { productSchema, ProductFormValues } from "../product.schema";
import { BasicDetailsForm } from "../components/BasicDetailsForm";
import { CategorySelector } from "../components/CategorySelector";

export default function NewProductPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [categories, setCategories] = useState<AdminCategory[]>([]);

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema) as unknown as Resolver<ProductFormValues>,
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

  const {
    handleSubmit,
    setValue,
    watch,
  } = form;

  const nameValue = watch("name");

  useEffect(() => {
    if (nameValue) {
      setValue("slug", slugify(nameValue));
    }
  }, [nameValue, setValue]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await categoryAdminService.getCategories();
        setCategories(data);
      } catch (error) {
        console.error("Failed to load categories", error);
        toast.error("Failed to load categories");
      }
    };
    fetchCategories();
  }, []);

  const onSubmit = async (values: ProductFormValues) => {
    setIsLoading(true);
    try {
      const payload: Parameters<typeof productAdminService.createProduct>[0] = {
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
      await productAdminService.createProduct(payload);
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
          <BasicDetailsForm form={form} isEditing={false} />
        </div>

        <div className="space-y-6">
          <CategorySelector form={form} categories={categories} />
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
