/** @format */

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Metadata } from "next";
import { urlFor } from "./sanity/lib/imageBuilder";
import sanityClient from "./sanity/lib/sanityClient";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const getPageData = async (type: string) => {
  const query = `*[_type == "${type}"][0]{
    ...,
  }`;

  const data = await sanityClient.fetch(query);
  return data;
};

export function getMetadata(data: any): Metadata {
  const seo = data;
  const metadata: any = {
    metadataBase: new URL("https://www.theexploreracademy.com/"),
    title: "The Explorers Academy",
    description: "Beyond Books, Explore every path to Brilliance",
    openGraph: { images: "/Logo/exp_logo.png" },
    twitter: {
      card: "summary_large_image",
      title: "The Explorers Academy",
      description: "Beyond Books, Explore every path to Brilliance",
      image: "/Logo/exp_logo.png",
    },
    icons: {
      icon: "/favicon.ico",
      shortcut: "/favicon.ico",
    },
    alternates: {
      languages: {
        "en-US": "https://www.theexploreracademy.com/",
      },
      canonical: "https://www.theexploreracademy.com/",
    },
  };

  if (!seo || (!seo.metaTitle && !seo.metaDescription)) {
    return metadata;
  }

  if (seo.metaTitle) {
    metadata.title = seo.metaTitle;
    metadata.twitter.title = seo.metaTitle;
  }
  if (seo.metaDescription) {
    metadata.description = seo.metaDescription;
    metadata.twitter.description = seo.metaDescription;
  }
  if (seo.metaImage) {
    const imageUrl = urlFor(seo.metaImage)?.url() ?? "/Logo/exp_logo.png";
    metadata.openGraph = { images: [imageUrl] };
    metadata.twitter.image = imageUrl;
  }

  if (seo.canonical) {
    metadata.alternates.canonical = seo.canonical;
  }

  metadata.openGraph.title = metadata.title;
  metadata.openGraph.description = metadata.description;
  return metadata;
}
