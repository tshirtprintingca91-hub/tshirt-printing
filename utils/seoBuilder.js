import { urlFor } from "./imageBuilder";
import sanityClient from "./sanityClient";

export const getPageData = async (type) => {
  const query = `*[_type == "${type}"][0]{
    ...,
    seo->{
      metaTitle,
      metaDescription,
      metaImage
    }
  }`;

  const data = await sanityClient.fetch(query);
  return data;
};

export function getMetadata(data) {
  const seo = data?.metaData;
  const metadata = {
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

  metadata.openGraph.title = metadata.title;
  metadata.openGraph.description = metadata.description;
  if (!seo) {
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
    const imageUrl = urlFor(seo.metaImage) ?? "/Logo/exp_logo.png";
    metadata.openGraph = { images: imageUrl };
    metadata.twitter.image = seo.metaImage?.data?.attributes?.url;
  }

  if (seo.canonical) {
    metadata.alternates.canonical = seo.canonical;
  }

  metadata.openGraph.title = metadata.title;
  metadata.openGraph.description = metadata.description;
  return metadata;
}
