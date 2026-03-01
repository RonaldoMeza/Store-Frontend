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
import { ProductFormValues } from "../product.schema";

interface CourseDetailsFormProps {
  form: UseFormReturn<ProductFormValues>;
}

export function CourseDetailsForm({ form }: CourseDetailsFormProps) {
  const { register, control, formState: { errors } } = form;

  return (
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
          placeholder="Asset identifier"
          {...register("courseDetails.previewVideoAssetId")}
        />
      </div>
    </div>
  );
}
