import Image from "next/image";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";

export const Banner = () => {
  return (
    <div className="w-full h-[1004px] relative bg-primary-orange">
      <Image
        className="z-0 pointer-events-none absolute top-0 left-0 h-full w-full"
        src="/bg/homeBanner.webp"
        alt="banner"
        height={1004}
        width={1920}
      />
      <div className="flex flex-col pt-[151px] items-center justify-center">
        <h1 className="uppercase z-10 text-center text-[60px] leading-[62px] text-primary-black font-medium font-bricolage">
          everything you wear,
          <br />
          MADE better.
        </h1>
        <h3 className="capitalize z-10 mt-3 text-center text-[24px] leading-[26px] text-primary-black font-medium font-bricolage">
          Everyday apparel including T-shirts, hoodies, sweatshirts,
          <br /> polos & sweatpants designed to customize, fit well, feel
          <br /> right, and last longer
        </h3>
        <Button className="capitalize flex items-center gap-2">
          view collection{" "}
          <span>
            <ArrowRight size={24} />
          </span>
        </Button>
      </div>
      <Image
        className="z-0 pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2"
        src="/bg/peopleGroup.webp"
        alt="banner"
        height={914}
        width={1524}
      />
    </div>
  );
};
