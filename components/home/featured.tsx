/** @format */

import { cn } from "@/helpers";
import Image from "next/image";

const cardsData = [
  {
    title: "Made & Printed Locally",
    description:
      "Printed in Canada for speed, reliability, and hands-on quality at every step.",
    image: "/icons/card1.svg",
    height: "105",
    width: "97",
  },
  {
    title: "Quality You Can Feel",
    description:
      "Well-built apparel that holds its shape, feels right, and lasts longer, no compromises!",
    image: "/icons/card2.svg",
    height: "131",
    width: "97",
  },
  {
    title: "Colour That Hits",
    description:
      "Bold, accurate colours with clean edges that bring your designs to life.",
    image: "/icons/card3.svg",
    height: "97",
    width: "97",
  },
];

export const Featured = () => {
  return (
    <div className="w-full relative">
      <div className="w-full max-w-[1296px] mx-auto h-[1563px] relative">
        <div className="pt-30 flex items-center justify-center gap-[93px]">
          {cardsData.map((card) => (
            <div
              className="flex z-10 p-10 bg-primary-white flex-col items-center justify-center w-[370px] h-[317px] shadow-[0px_0px_45px_0px_#8E8A8640] bg-primary-white rounded-[24px]"
              key={card.title}
            >
              <Image
                src={card.image}
                alt="icon"
                height={Number(card.height)}
                width={Number(card.width)}
              />
              <h3 className="text-[24px] leading-[26px] text-primary-orange font-semibold mt-6">
                {card.title}
              </h3>
              <p className="text-[18px] text-center leading-[26px] text-primary-black font-medium mt-2.5">
                {card.description}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-30">
          <h4 className="capitalize text-[32px] leading-[28px] text-primary-orange font-medium">
            our bestseller’s
          </h4>
          <h3 className="uppercase text-[48px] leading-[52px] text-primary-black font-medium font-bricolage mt-2">
            featured collections
          </h3>
          <div className="mt-15 flex items-center justify-center gap-[24px]">
            {[1, 2, 3].map((item, index) => (
              <Image
                key={index}
                src={`/assets/feature${item}.webp`}
                alt="feature"
                className={cn(index === 1 && "mt-[53px]")}
                height={503}
                width={420}
              />
            ))}
          </div>
        </div>
        <div className="mt-30">
          <h4 className="capitalize text-[32px] leading-[28px] text-primary-orange font-medium">
            bored of pre-sets?
          </h4>
          <h3 className="uppercase text-[48px] leading-[52px] text-primary-black font-medium font-bricolage mt-2">
            customize with your own designs
          </h3>
        </div>
      </div>
    </div>
  );
};
