import type { Metadata } from "next";
import { absoluteUrl, siteConfig, withTrailingSlash } from "../config/site";

export interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}

/**
 * Builds consistent canonical, OpenGraph, and Twitter metadata per route so subpages
 * never inherit the root URL or homepage social snippets.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  modifiedTime,
}: PageMetadataInput): Metadata {
  const canonical = withTrailingSlash(path);
  const url = absoluteUrl(path);
  const socialTitle = title.includes(siteConfig.brandName)
    ? title
    : `${title} | ${siteConfig.brandName}`;
  const ogImage = {
    url: absoluteUrl("/opengraph-image"),
    width: 1200,
    height: 630,
    alt: `${siteConfig.brandName} — ${title}`,
  };

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph:
      type === "article"
        ? {
            type: "article",
            url,
            siteName: siteConfig.brandName,
            title: socialTitle,
            description,
            images: [ogImage],
            ...(publishedTime ? { publishedTime } : {}),
            ...(modifiedTime ? { modifiedTime } : {}),
            authors: [siteConfig.ownerName],
          }
        : {
            type: "website",
            url,
            siteName: siteConfig.brandName,
            title: socialTitle,
            description,
            images: [ogImage],
          },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [ogImage.url],
    },
  };
}
