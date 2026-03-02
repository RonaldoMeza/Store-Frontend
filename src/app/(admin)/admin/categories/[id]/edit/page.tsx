"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { Loader2, ArrowLeft, Save } from "lucide-react";
import { Button } from "@/shared/ui/button";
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
import { toast } from "sonner";
import { categoryAdminService, AdminCategory } from "@/services/categoryService";
import Link from "next/link";

type FormValues = {
  name: string;
  description?: string;
  parentId?: string | null;
};

export default function EditCategoryPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const id = params?.id;
  const [isLoading, setIsLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [categories, setCategories] = useState<AdminCategory[]>([]);

  const { register, handleSubmit, setValue, control } = useForm<FormValues>({
    defaultValues: {
      name: "",
      description: "",
      parentId: null,
    },
  });

  useEffect(() => {
    const load = async () => {
      try {
        const [cats, cat] = await Promise.all([
          categoryAdminService.getCategories(),
          id ? categoryAdminService.getCategoryById(id) : Promise.resolve(null),
        ]);
        setCategories(cats);
        if (cat) {
          setValue("name", cat.name);
          setValue("description", cat.description || "");
          setValue("parentId", cat.parentId || null);
        }
      } catch (e) {
        console.error(e);
        toast.error("Failed to load category");
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, [id, setValue]);

  const onSubmit = async (values: FormValues) => {
    if (!id) return;
    setSaving(true);
    try {
      await categoryAdminService.updateCategory(id, {
        name: values.name,
        description: values.description || undefined,
        parentId: values.parentId ?? null,
      });
      toast.success("Category updated");
      router.push("/admin/categories");
    } catch (error) {
      console.error(error);
      toast.error("Failed to update category");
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

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="flex items-center gap-4">
        <Link href="/admin/categories">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Edit Category</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Update category information.</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Category Details</CardTitle>
          <CardDescription>Basic information.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" {...register("name")} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" className="min-h-[120px]" {...register("description")} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="parentId">Parent Category</Label>
            <Controller
              control={control}
              name="parentId"
              render={({ field }) => (
                <Select 
                  onValueChange={(val) => field.onChange(val === "none" ? null : val)} 
                  value={field.value || "none"}
                >
                  <SelectTrigger id="parentId">
                    <SelectValue placeholder="None" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">None</SelectItem>
                    {categories.map((c) => (
                      <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-4 pb-8">
        <Button variant="outline" type="button" onClick={() => router.back()}>
          Cancel
        </Button>
        <Button onClick={handleSubmit(onSubmit)} disabled={saving}>
          {saving ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="mr-2 h-4 w-4" />
              Save Changes
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
