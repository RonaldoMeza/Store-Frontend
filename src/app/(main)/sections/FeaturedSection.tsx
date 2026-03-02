import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/shared/ui/button";

export function FeaturedSection() {
   return (
      <section className="container">
         <div className="grid gap-8 md:grid-cols-2">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-muted">
               <Image
                  src="https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=fashion%20model%20holding%20a%20bag%20stylish%20blue%20sky%20background&image_size=portrait_4_3"
                  alt="Featured Bag"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
               />
               <div className="absolute bottom-8 left-8">
                  <div className="rounded-full bg-white/90 px-6 py-3 backdrop-blur-md">
                     <p className="font-bold text-primary">$35.00</p>
                  </div>
               </div>
            </div>

            <div className="flex flex-col gap-8">
               <div className="flex items-start justify-between">
                  <h2 className="text-4xl font-bold leading-tight">Top Product Of <br /> The Month</h2>
                  <p className="max-w-xs text-sm text-muted-foreground">Made from recycled materials. Sustainable fashion matters.</p>
               </div>

               <div className="grid gap-6 sm:grid-cols-2">
                  <div className="relative aspect-square overflow-hidden rounded-3xl bg-orange-100">
                     <Image
                        src="https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=orange%20sunglasses%20summer%20vibes&image_size=square"
                        alt="Product"
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 25vw"
                        className="object-cover"
                     />
                     <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-full bg-white/90 p-2 pl-4 backdrop-blur-md">
                        <span className="font-bold text-sm">$45.00</span>
                        <Button size="icon" className="h-8 w-8 rounded-full bg-black text-white">
                           <ArrowRight className="h-4 w-4" />
                        </Button>
                     </div>
                  </div>
                  <div className="relative aspect-square overflow-hidden rounded-3xl bg-blue-100">
                     <Image
                        src="https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=blue%20hat%20fashion%20accessory&image_size=square"
                        alt="Product"
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 25vw"
                        className="object-cover"
                     />
                     <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-full bg-white/90 p-2 pl-4 backdrop-blur-md">
                        <span className="font-bold text-sm">$55.00</span>
                        <Button size="icon" className="h-8 w-8 rounded-full bg-black text-white">
                           <ArrowRight className="h-4 w-4" />
                        </Button>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
}
