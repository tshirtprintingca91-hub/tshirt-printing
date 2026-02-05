/** @format */

import Image from "next/image";
import { Banner } from "./banner";
import { Customise } from "./cutomize";
import { Featured } from "./featured";
import { BulkBanner } from "./bulkBanner";
import { HomeFaq } from "./homeFaq";

export const Container = ({ faqData }: { faqData?: any[] }) => {
  return (
    <div className="max-w-[1920px] mx-auto bg-primary-white relative">
      <Image
        className="z-[0] pointer-events-none absolute top-[100px] left-0 h-[4608px] w-[1920px]"
        src="/bg/grid-bg.svg"
        alt="banner"
        height={4608}
        width={1920}
      />
      <Banner />
      <Featured />
      <Customise />
      <BulkBanner />
      <HomeFaq faqData={faqData} />
    </div>
  );
};
