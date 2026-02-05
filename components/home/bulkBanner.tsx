/** @format */

import Image from "next/image";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";

const bulkItems = [
  "Tiered pricing (10+, 25+, 50+, 100+)",
  "Dedicated account support",
  "Sample approval before full run",
  "Fast Vancouver-wide delivery",
];

export const BulkBanner = () => {
  return (
    <div className="bg-primary-orange w-full h-[519px] font-montserrat py-[69px] px-[240px] relative">
      <Image
        src="/assets/bulkBanner.webp"
        alt="bulkBanner"
        height={517}
        width={960}
        className="z-0 pointer-events-none absolute top-0 right-0"
      />
      <div className="z-1 flex flex-col items-start justify-center max-w-[591px] w-full">
        <h2 className="text-primary-white text-[40px] leading-7 font-medium font-bricolage">
          Bulk orders, made simple.
        </h2>
        <p className="text-primary-white text-[20px] font-semibold mt-4">
          Whether you're outfitting a team, launching merch, or planning an
          event, we offer scalable production with transparent pricing.
        </p>
        <p className="text-primary-white text-[18px] leading-[26px] font-semibold mt-6">
          Bulk Features
        </p>
        <div className="flex flex-col gap-1.5 mt-6">
          {bulkItems.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-2 text-primary-white text-[18px] font-semibold"
            >
              <span>*</span>
              <span>{item}</span>
            </div>
          ))}
        </div>
        <Button className="flex items-center gap-2">
          Place A Bulk Order <ArrowRight size={24} />
        </Button>
      </div>
    </div>
  );
};
