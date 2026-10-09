"use client";

import Image from "next/image";
import ScrollPinnedCardSection from "./scroll-pinned-card-section";

const CLIENT_LOGOS = [
  { name: "Etihad Sugar Mills", src: "/assets/images/etihadLogo.png" },
  { name: "Sharif Group", src: "/assets/images/sharifGroupLogo.jpeg" },
  { name: "RYK Mills Ltd", src: "/assets/images/RYKLogo.png" },
  { name: "Nishat Chunian", src: "/assets/images/nishat-new.png" },
  { name: "Noon Sugar Mills", src: "/assets/images/images.png" },
  { name: "Hunza Sugar Mills", src: "/assets/images/Hunza-Sugar-Mill.webp" },
  {
    name: "FrieslandCampina Engro",
    src: "/assets/images/FrieslandCampina_Engro_logo.png",
  },
  { name: "Sareena Textiles", src: "/assets/images/sareena.png" },
  {
    name: "International Paper Mills",
    src: "/assets/images/International_Paper_Logo.png",
  },
  {
    name: "Sazgar Engineering Works",
    src: "/assets/images/Ai-sazgar-logo-min.webp",
  },
  { name: "Al Aziz Group", src: "/assets/images/al-aziz-logo.png" },
  { name: "Safina", src: "/assets/images/safina-logo.png" },
  { name: "Adam", src: "/assets/images/adam.gif" },
  { name: "Services", src: "/assets/images/services-logo.png" },
  { name: "Macca", src: "/assets/images/macca-logo.png" },
];

export default function TopClients() {
  return (
    <ScrollPinnedCardSection
      id="clients"
      eyebrow="Trusted partnerships"
      title="Working with"
      accent="industry leaders"
      description="We value the long-term relationships we have built with organizations across Pakistan’s industrial landscape."
      className="bg-white"
    >
      {CLIENT_LOGOS.map((client) => (
        <article
          key={client.name}
          className="flex w-[220px] flex-none flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-lg sm:w-[248px]"
        >
          <div className="flex h-36 items-center justify-center bg-slate-50 px-6 py-5 sm:h-40">
            <Image
              src={client.src}
              alt={`${client.name} logo`}
              width={200}
              height={112}
              sizes="248px"
              className="max-h-24 w-full object-contain"
            />
          </div>
          <div className="min-h-[72px] border-t border-slate-100 px-5 py-4">
            <h3 className="text-sm font-semibold leading-5 text-slate-800">
              {client.name}
            </h3>
            <p className="mt-1 text-xs text-slate-500">Client partnership</p>
          </div>
        </article>
      ))}
    </ScrollPinnedCardSection>
  );
}
