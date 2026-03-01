export type ProductType = 'COURSE' | 'DIGITAL' | 'PHYSICAL';
export type ProductStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
export type CourseLevel = 'BASIC' | 'INTERMEDIATE' | 'ADVANCED';

export const statusLabelMap: Record<ProductStatus, string> = {
  PUBLISHED: 'Publicado',
  DRAFT: 'Borrador',
  ARCHIVED: 'Archivado',
};

export const statusClassMap: Record<ProductStatus, string> = {
  PUBLISHED: "badge-published",
  DRAFT: "badge-draft",
  ARCHIVED: "badge-archived",
};

export const typeLabelMap: Record<ProductType, string> = {
  COURSE: 'Curso',
  DIGITAL: 'Digital',
  PHYSICAL: 'Físico',
};
