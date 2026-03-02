"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm, Control, Controller, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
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
import { slugify } from "@/lib/utils";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  description: z.string().optional(),
  parentId: z.string().optional().nullable(),
});

type FormValues = z.infer<typeof formSchema>;

function SlugInput({ control }: { control: Control<FormValues> }) {
  const name = useWatch({
    control,
    name: "name",
    defaultValue: "",
  });

  const slug = slugify(name);

  return (
    <div className="space-y-2">
      <Label htmlFor="slug">Slug (Auto-generated)</Label>
      <Input id="slug" value={slug} disabled readOnly className="bg-gray-100 dark:bg-zinc-800" />
      <p className="text-xs text-gray-500 dark:text-gray-400">
        The slug is the URL-friendly version of the name. It is automatically generated.
      </p>
    </div>
  );
}

export default function NewCategoryPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [categories, setCategories] = useState<AdminCategory[]>([]);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      description: "",
      parentId: "none",
    },
  });

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await categoryAdminService.getCategories();
        setCategories(data);
      } catch (error) {
        console.error("Failed to load categories", error);
        toast.error("Failed to load parent categories");
      }
    };
    fetchCategories();
  }, []);

  const onSubmit = async (values: FormValues) => {
    setIsLoading(true);
    try {
      const payload = {
        ...values,
        parentId: values.parentId === "none" ? null : values.parentId,
      };
      
      await categoryAdminService.createCategory(payload);
      toast.success("Category created successfully");
      router.push("/admin/categories");
    } catch (error) {
      console.error(error);
      toast.error("Failed to create category");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="flex items-center gap-4">
        <Link href="/admin/categories">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Create Category</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Add a new category to organize your products.</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Category Details</CardTitle>
          <CardDescription>
            Enter the basic information for the new category.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input 
                id="name" 
                placeholder="e.g. Development, Design..." 
                {...register("name")} 
              />
              <p className="text-xs text-gray-500 dark:text-gray-400">
                This is the name that will be displayed to customers.
              </p>
              {errors.name && (
                <p className="text-sm text-red-500">{errors.name.message}</p>
              )}
            </div>

            <SlugInput control={control} />

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea 
                id="description" 
                placeholder="Category description..." 
                {...register("description")} 
              />
              {errors.description && (
                <p className="text-sm text-red-500">{errors.description.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="parentId">Parent Category (Optional)</Label>
              <Controller
                control={control}
                name="parentId"
                render={({ field }) => (
                  <Select 
                    onValueChange={field.onChange} 
                    defaultValue={field.value || "none"}
                  >
                    <SelectTrigger id="parentId">
                      <SelectValue placeholder="Select a parent category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">None (Top Level)</SelectItem>
                      {categories.map((category) => (
                        <SelectItem key={category.id} value={category.id}>
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Select a parent category to create a subcategory.
              </p>
              {errors.parentId && (
                <p className="text-sm text-red-500">{errors.parentId.message}</p>
              )}
            </div>

            <div className="flex justify-end pt-4">
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    <Save className="mr-2 h-4 w-4" />
                    Create Category
                  </>
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
