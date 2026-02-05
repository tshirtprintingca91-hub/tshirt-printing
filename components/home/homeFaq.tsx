/** @format */

"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";

interface FaqItem {
  question: string;
  answer: string;
}

export const HomeFaq = ({ faqData }: { faqData?: FaqItem[] }) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const faq = faqData || [];
  return (
    <div className="mt-30 pb-30 max-w-[1296px] mx-auto">
      <h4 className="capitalize text-[32px] leading-[28px] text-primary-orange font-medium">
        clear your doubts
      </h4>
      <h3 className="uppercase text-[48px] leading-[52px] text-primary-black font-medium font-bricolage mt-2">
        Frequently asked questions
      </h3>
      <div className="flex flex-row flex-wrap gap-y-6 gap-x-[120px] mt-15 max-w-[1296px] mx-auto font-montserrat cursor-pointer px-[50px]">
        {faq?.map((el, index) => (
          <div
            key={index}
            className="w-full md:w-[calc(50%-60px)] h-fit rounded-[12px] py-[10px] px-5"
          >
            <div
              className="flex justify-between items-center clickable"
              onClick={() => handleToggle(index)}
            >
              <p className="text-primary-black font-medium lg:text-[20px] text-base leading-6">
                {el?.question}
              </p>
              {expandedIndex === index ? (
                <Minus
                  className="text-primary-black"
                  size={20}
                  strokeWidth={5}
                />
              ) : (
                <Plus
                  className="text-primary-black"
                  size={20}
                  strokeWidth={5}
                />
              )}
            </div>

            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                expandedIndex === index
                  ? "max-h-[500px] opacity-100"
                  : "max-h-0 opacity-0"
              }`}
            >
              <p className="mt-3 text-primary-black lg:text-[18px] font-medium leading-[28px]">
                {el?.answer}
              </p>
            </div>
            <div className="h-0.5 w-full mt-6 bg-primary-orange" />
          </div>
        ))}
      </div>
    </div>
  );
};
