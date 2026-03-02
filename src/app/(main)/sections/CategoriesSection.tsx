import Image from "next/image";
import { Button } from "@/shared/ui/button";
import { Badge } from "@/shared/ui/badge";

export function CategoriesSection() {
  return (
    <section className="container">
      <div className="grid gap-6 md:grid-cols-3">
        {/* Card 1 - Pink */}
        <div className="group relative overflow-hidden rounded-[2rem] bg-[#fce7f3] p-8 transition-all hover:shadow-lg">
          <div className="relative z-10 flex flex-col items-start gap-4">
            <Badge variant="secondary" className="bg-white/80 text-pink-700 backdrop-blur-sm">
              New Arrival
            </Badge>
            <h3 className="text-3xl font-bold text-pink-950">Pink <br /> Fashion</h3>
            <p className="font-medium text-pink-800">$140.00</p>
            <Button size="sm" variant="default" className="mt-4 rounded-full bg-pink-950 hover:bg-pink-900">
              Shop Now
            </Button>
          </div>
           <div className="absolute bottom-0 right-0 h-48 w-48 translate-x-10 translate-y-10">
              <Image
                src="https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=pink%20dress%20fashion%20item%20isolated&image_size=square"
                alt="Pink Fashion"
                fill
                sizes="192px"
                className="object-contain"
              />
           </div>
        </div>

        {/* Card 2 - Yellow/Autumn */}
        <div className="group relative overflow-hidden rounded-[2rem] bg-[#fef3c7] p-8 transition-all hover:shadow-lg">
          <div className="relative z-10 flex flex-col items-start gap-4">
            <Badge variant="secondary" className="bg-white/80 text-amber-700 backdrop-blur-sm">
              Trending
            </Badge>
            <h3 className="text-3xl font-bold text-amber-950">Autumn <br /> Frock</h3>
            <p className="font-medium text-amber-800">$190.00</p>
            <Button size="sm" variant="default" className="mt-4 rounded-full bg-amber-950 hover:bg-amber-900">
              Shop Now
            </Button>
          </div>
          <div className="absolute bottom-0 right-0 h-48 w-48 translate-x-10 translate-y-10">
              <Image
                src="https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=yellow%20autumn%20jacket%20fashion&image_size=square"
                alt="Autumn"
                fill
                sizes="192px"
                className="object-contain"
              />
           </div>
        </div>

        {/* Card 3 - Purple */}
        <div className="group relative overflow-hidden rounded-[2rem] bg-[#ede9fe] p-8 transition-all hover:shadow-lg">
          <div className="relative z-10 flex flex-col items-start gap-4">
            <Badge variant="secondary" className="bg-white/80 text-violet-700 backdrop-blur-sm">
              Best Seller
            </Badge>
            <h3 className="text-3xl font-bold text-violet-950">Purple <br /> Standards</h3>
            <p className="font-medium text-violet-800">$90.00</p>
            <Button size="sm" variant="default" className="mt-4 rounded-full bg-violet-950 hover:bg-violet-900">
              Shop Now
            </Button>
          </div>
           <div className="absolute bottom-0 right-0 h-48 w-48 translate-x-10 translate-y-10">
              <Image
                src="https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=purple%20sneakers%20shoes&image_size=square"
                alt="Purple"
                fill
                sizes="192px"
                className="object-contain"
              />
           </div>
        </div>
      </div>
    </section>
  );
}
