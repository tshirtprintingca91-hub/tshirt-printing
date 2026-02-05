/** @format */

import { cn } from "@/helpers";
import Image from "next/image";
import Link from "next/link";

export const CategoryContainer = () => {
  const categoryData = [
    {
      title: "T-Shirts",
      link: "/category/t-shirts",
    },
    {
      title: "Layers",
      link: "/category/hoodies",
    },
    {
      title: "Bottom-wear",
      link: "/category/Bottom-Wear",
    },
    {
      title: "Accessories",
      link: "/category/accessories",
    },
  ];
  return (
    <div className="max-w-[1296px] mx-auto pt-30 bg-bg-primary">
      <div className="mt-10">
        <h4 className="capitalize text-[32px] leading-[28px] text-primary-orange font-medium">
          all you need
        </h4>
        <h3 className="uppercase text-[48px] leading-[52px] text-primary-black font-medium font-bricolage mt-2">
          our products
        </h3>
      </div>
      <div className="mt-15 mx-8 pb-10 flex justify-between gap-[90px]">
        <Image
          src="/assets/cutomize.webp"
          alt="category"
          height={476}
          width={540}
          className="rounded-[16px] shadow-[0px_0px_45px_0px_#8E8A8640]"
        />
        <div className="flex flex-col h-fit my-auto justify-center w-full max-w-[599px]">
          {categoryData.map((category, index) => (
            <div
              className={cn(
                "flex flex-col mt-6 border-b-[3px] border-primary-orange pl-5 pb-4",
                index === 0 && "mt-0",
              )}
              key={category.title}
            >
              <Link href={category.link}>
                <p className="text-[32px] font-bricolage leading-[28px] text-primary-grey font-light">
                  {category.title}
                </p>
              </Link>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-30">
        <div className="mt-10">
          <h4 className="capitalize text-[32px] leading-[28px] text-primary-orange font-medium">
            selling like hotcakes
          </h4>
          <h3 className="uppercase text-[48px] leading-[52px] text-primary-black font-medium font-bricolage mt-2">
            our bestsellers
          </h3>
        </div>
      </div>
    </div>
  );
};
