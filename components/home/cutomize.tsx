/** @format */

"use client";
/** @format */

import { cn } from "@/helpers";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";

const customiseData = [
  {
    title: "choose your canvas",
    description:
      "Choose from a selection of everyday apparel including T-shirts, hoodies, sweatshirts, polos, and sweatpants designed to customize, fit well, feel right, and last longer.",
    height: 60,
    width: 79,
  },
  {
    title: "add your designs",
    description:
      "Upload your artwork, logo, or text. Place it where you want and preview it in real time. Keep it minimal or go bold, it’s   100%your call!",
    height: 69,
    width: 67,
  },
  {
    title: "printing & delivery",
    description:
      "We handle the rest. Precision printing, strict quality checks, and fast delivery; finished pieces, ready to wear or sell!",
    height: 58,
    width: 58,
  },
];

export const Customise = () => {
  const [progress, setProgress] = useState([0, 0]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const viewportHeight = window.innerHeight;
      const cards = cardRefs.current;

      if (cards[0] && cards[1] && cards[2]) {
        const rect2 = cards[1].getBoundingClientRect();
        const rect3 = cards[2].getBoundingClientRect();

        const viewportCenter = viewportHeight / 2;

        const start1 = viewportHeight;
        const end1 = viewportCenter;
        let p1 = (start1 - rect2.top) / (start1 - end1);
        p1 = Math.max(0, Math.min(1, p1));

        const start2 = viewportHeight;
        const end2 = viewportCenter;
        let p2 = (start2 - rect3.top) / (start2 - end2);
        p2 = Math.max(0, Math.min(1, p2));

        setProgress([p1, p2]);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className="w-full max-w-[1920px] mx-auto relative font-montserrat mb-[120px]"
      ref={containerRef}
    >
      <div className="pt-15 max-w-[1296px] mx-auto flex justify-center gap-[123px] items-center pl-16">
        <div className="flex flex-col justify-center items-center gap-2.5">
          {/* Step 01 */}
          <p className="text-primary-orange text-[34px] font-semibold">01</p>

          {/* Line 1 */}
          <div
            className="w-2 h-[246px] rounded-full bg-[linear-gradient(to_bottom,var(--color-primary-orange)_var(--p),var(--color-primary-grey)_var(--p))]"
            style={{ "--p": `${progress[0] * 100}%` } as any}
          />

          {/* Step 02 */}
          <p
            className={cn(
              "text-[34px] font-semibold transition-colors duration-500",
              progress[0] >= 0.9 ? "text-primary-orange" : "text-primary-grey",
            )}
          >
            02
          </p>

          {/* Line 2 */}
          <div
            className="w-2 h-[246px] rounded-full bg-[linear-gradient(to_bottom,var(--color-primary-orange)_var(--p),var(--color-primary-grey)_var(--p))]"
            style={{ "--p": `${progress[1] * 100}%` } as any}
          />

          {/* Step 03 */}
          <p
            className={cn(
              "text-[34px] font-semibold transition-colors duration-500",
              progress[1] >= 0.9 ? "text-primary-orange" : "text-primary-grey",
            )}
          >
            03
          </p>
        </div>

        <div className="flex flex-col gap-10">
          {customiseData.map((item, index) => (
            <div
              key={index}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className="z-1 relative flex gap-10 items-center justify-center max-w-[836px] h-[253px] bg-primary-white shadow-[0px_0px_45px_0px_#8E8A8640] rounded-[24px] p-10"
            >
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center gap-6">
                  <Image
                    src={`/icons/customize${index + 1}.svg`}
                    alt={`customize${index + 1}`}
                    height={Number(item.height)}
                    width={Number(item.width)}
                  />
                  <h2 className="text-primary-orange text-[24px] capitalize font-semibold ">
                    {item.title}
                  </h2>
                </div>
                <p className="text-primary-black text-[18px] leading-7 font-medium">
                  {item.description}
                </p>
              </div>
              <Image
                src={`/assets/customize-${index + 1}.png`}
                alt="arrow"
                height={173}
                width={173}
              />
            </div>
          ))}
        </div>
        <div className="w-[43px] relative h-[620px] ml-[5%]">
          <Image
            src="/assets/skates.webp"
            alt="skates"
            height={625}
            width={447}
            className="z-0 pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 max-w-none"
          />
        </div>
      </div>
      <Button
        variant="secondary"
        className="mt-15 mx-auto flex items-center gap-2"
      >
        Start customizing! <ArrowRight size={24} />
      </Button>
    </div>
  );
};
