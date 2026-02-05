/** @format */

import { Container } from "@/components/home/container";
import { Metadata } from "next";
import { getMetadata, getPageData } from "@/helpers";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getPageData("homepage");
  return getMetadata(data);
}

export default async function Home() {
  const data = await getPageData("homepage");

  return <Container faqData={data?.faqList} />;
}
