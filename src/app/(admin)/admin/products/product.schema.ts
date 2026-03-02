import * as z from "zod";

export const productSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  slug: z.string().optional(),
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

export type ProductFormValues = z.infer<typeof productSchema>;
