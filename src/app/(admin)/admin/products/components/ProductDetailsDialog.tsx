
import { useEffect, useState } from "react";
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { Badge } from "@/shared/ui/badge";
import { AdminProduct, productAdminService } from "@/services/productService";
import Image from "next/image";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { 
  DollarSign, 
  Hash, 
  Layers, 
  Calendar,
  Coins,
  GraduationCap,
  Loader2,
  Clock,
  BookOpen,
  Target,
  FileText
} from "lucide-react";
import { 
  ProductStatus, 
  ProductType,
  statusLabelMap, 
  statusClassMap,
  typeLabelMap
} from "@/services/product.constants";

interface ProductDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product: AdminProduct | null;
}

export function ProductDetailsDialog({ open, onOpenChange, product: initialProduct }: ProductDetailsDialogProps) {
  const [product, setProduct] = useState<AdminProduct | null>(initialProduct);

  useEffect(() => {
    let active = true;

    if (open && initialProduct) {
      productAdminService.getProductById(initialProduct.id)
        .then((fullProduct) => {
          if (active && fullProduct) {
            setProduct(fullProduct);
          }
        })
        .catch((err) => console.error(err))
        .finally(() => {});
    }

    return () => {
      active = false;
    };
  }, [open, initialProduct]);

  if (!product && !initialProduct) return null;
  
  // Use product state if available, otherwise initialProduct
  const displayProduct = product || initialProduct;
  const loading = open && !!initialProduct && !product;
  if (!displayProduct) return null;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'decimal',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(price);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] p-0 overflow-hidden flex flex-col gap-0 border-none shadow-2xl">
        <div className="p-6 pb-2">
          <DialogHeader>
            <DialogTitle>Detalles del Producto</DialogTitle>
            <DialogDescription>
              Información completa del producto seleccionado.
            </DialogDescription>
          </DialogHeader>
        </div>
        
        <div className="overflow-y-auto p-6 pt-2 custom-scrollbar">
          <div className="grid gap-6">
            <div className="flex items-start gap-4">
            <div className="relative h-24 w-24 flex-shrink-0 rounded-lg border border-gray-200 dark:border-zinc-800 overflow-hidden">
              <Image
                src={displayProduct.imageUrl || "https://placehold.co/200x200"}
                alt={displayProduct.name}
                fill
                sizes="96px"
                className="object-cover"
                unoptimized
              />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                {displayProduct.name}
                {loading && <Loader2 className="h-4 w-4 animate-spin text-gray-400" />}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{displayProduct.slug}</p>
              <div className="flex gap-2 mt-2">
                <Badge className={statusClassMap[displayProduct.status as ProductStatus]} variant="outline">
                  {statusLabelMap[displayProduct.status as ProductStatus]}
                </Badge>
                <Badge variant="outline">
                  {typeLabelMap[displayProduct.type as ProductType]}
                </Badge>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center gap-2">
                <DollarSign className="h-3 w-3" /> Precio
              </p>
              <p className="text-base font-semibold">
                {formatPrice(displayProduct.price)}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center gap-2">
                <Coins className="h-3 w-3" /> Moneda
              </p>
              <div className="text-base font-semibold">
                <Badge variant="secondary" className="font-mono">
                  {displayProduct.currency}
                </Badge>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center gap-2">
                <Hash className="h-3 w-3" /> Stock
              </p>
              <p className="text-base font-semibold">
                {displayProduct.stock === null ? 'N/A' : (displayProduct.stock !== null ? displayProduct.stock : '0')}
              </p>
            </div>
            <div className="space-y-1 col-span-2">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center gap-2">
                <Layers className="h-3 w-3" /> Descripción
              </p>
              <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                {displayProduct.description || "Sin descripción disponible."}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center gap-2">
                <Calendar className="h-3 w-3" /> Creado
              </p>
              <p className="text-sm">
                {displayProduct.createdAt ? format(new Date(displayProduct.createdAt), "PPP", { locale: es }) : "-"}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center gap-2">
                <Calendar className="h-3 w-3" /> Actualizado
              </p>
              <p className="text-sm">
                {displayProduct.updatedAt ? format(new Date(displayProduct.updatedAt), "PPP", { locale: es }) : "-"}
              </p>
            </div>
          </div>
          
          {displayProduct.categories && displayProduct.categories.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Categorías</p>
              <div className="flex flex-wrap gap-2">
                {displayProduct.categories.map((cat) => (
                  <Badge key={cat.id} variant="secondary">
                    {cat.name}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {displayProduct.type === 'COURSE' && displayProduct.courseDetails && (
            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-zinc-800">
              <h4 className="text-base font-semibold mb-4 flex items-center gap-2 text-blue-600 dark:text-blue-400">
                <GraduationCap className="h-5 w-5" /> Detalles del Curso
              </h4>
              <div className="grid grid-cols-2 gap-x-4 gap-y-6">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Nivel</p>
                  <Badge variant="outline" className="capitalize">
                    {displayProduct.courseDetails.level?.toLowerCase() || 'N/A'}
                  </Badge>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Idioma</p>
                  <p className="text-sm font-medium">
                    {displayProduct.courseDetails.languageCode === 'es' ? 'Español' : 
                     (displayProduct.courseDetails.languageCode === 'en' ? 'Inglés' : displayProduct.courseDetails.languageCode)}
                  </p>
                </div>
                
                <div className="space-y-1">
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center gap-2">
                    <BookOpen className="h-3 w-3" /> Lecciones
                  </p>
                  <p className="text-sm">{displayProduct.courseDetails.totalLessons || 0}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center gap-2">
                    <Clock className="h-3 w-3" /> Duración
                  </p>
                  <p className="text-sm">{displayProduct.courseDetails.totalDurationMinutes || 0} min</p>
                </div>

                {displayProduct.courseDetails.whatYouWillLearn && (
                  <div className="col-span-2 space-y-1">
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center gap-2">
                      <Target className="h-3 w-3" /> Lo que aprenderás
                    </p>
                    <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                      {displayProduct.courseDetails.whatYouWillLearn}
                    </p>
                  </div>
                )}

                {displayProduct.courseDetails.requirements && (
                  <div className="col-span-2 space-y-1">
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center gap-2">
                      <FileText className="h-3 w-3" /> Requisitos
                    </p>
                    <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                      {displayProduct.courseDetails.requirements}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </DialogContent>
  </Dialog>
);
}
