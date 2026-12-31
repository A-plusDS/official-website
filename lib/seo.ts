import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/site-url";

export const DEFAULT_OG_IMAGE_PATH = "/assets/otherkind/og-otherkind.png";

export interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: {
    url: string;
    width?: number;
    height?: number;
    alt?: string;
    type?: string;
  };
}

export function buildPageMetadata({
  title,
  description,
  path,
  image,
}: PageMetadataOptions): Metadata {
  const siteUrl = getSiteUrl();
  const fullTitle = `${title} | Otherkind Technologies`;
  const imgUrl = image?.url ?? DEFAULT_OG_IMAGE_PATH;
  const imgWidth = image?.width ?? 1200;
  const imgHeight = image?.height ?? 630;
  const imgAlt = image?.alt ?? fullTitle;
  const absoluteImgUrl = imgUrl.startsWith("http")
    ? imgUrl
    : `${siteUrl}${imgUrl}`;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: "Otherkind Technologies",
      locale: "en_US",
      type: "website",
      images: [
        {
          url: imgUrl,
          secureUrl: absoluteImgUrl,
          width: imgWidth,
          height: imgHeight,
          type: image?.type ?? "image/png",
          alt: imgAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [imgUrl],
    },
  };
}
