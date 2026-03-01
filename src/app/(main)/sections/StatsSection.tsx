import { Marquee } from "@/components/ui/marquee";

export function StatsSection() {
  const logos = [
    "GRAPHIC STUDIO",
    "L A G O M",
    "F O R T E X",
    "T A B A S",
    "GRAPHIC STUDIO",
    "L A G O M",
    "F O R T E X",
    "T A B A S",
  ];

  return (
    <section className="w-full overflow-hidden py-10">
      <Marquee pauseOnHover className="[--duration:20s]">
        {logos.map((logo, index) => (
          <div key={`${logo}-${index}`} className="mx-8 flex items-center justify-center">
            <span className="text-2xl font-bold opacity-60 grayscale transition-all hover:grayscale-0 whitespace-nowrap dark:text-white">
              {logo}
            </span>
          </div>
        ))}
      </Marquee>
    </section>
  );
}
