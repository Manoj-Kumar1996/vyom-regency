import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/seo";
import { getAllProperties } from "@/lib/properties";
import { getAllPosts } from "@/lib/blog";
import { getAllPublishedCmsPages } from "@/lib/cms";

export const dynamic = "force-dynamic";

const STATIC_ROUTES = [
  "",
  "/about",
  "/founder",
  "/contact",
  "/gallery",
  "/estates",
  "/blog",
  "/location",
  "/privacy-policy",
];

/** A slug must be URL-safe (no spaces, no unicode, no reserved characters) — otherwise the
 * emitted `<loc>` violates the sitemap protocol and Google rejects the entry. */
function isValidSlug(slug: string | null | undefined): boolean {
  if (!slug) return false;
  try {
    return encodeURIComponent(slug) === slug && !/\s/.test(slug);
  } catch {
    return false;
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = await getSiteUrl();

  const [properties, posts, cmsPages] = await Promise.all([
    getAllProperties().catch(() => []),
    getAllPosts().catch(() => []),
    getAllPublishedCmsPages().catch(() => []),
  ]);

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
  }));

  const propertyEntries: MetadataRoute.Sitemap = properties
    .filter((property) => property.robots_index !== false && isValidSlug(property.slug))
    .map((property) => ({
      url: `${siteUrl}/estates/${property.slug}`,
      lastModified: property.created_at ? new Date(property.created_at) : new Date(),
    }));

  const postEntries: MetadataRoute.Sitemap = posts
    .filter((post) => post.robots_index !== false && isValidSlug(post.slug))
    .map((post) => ({
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: new Date(),
    }));

  const cmsEntries: MetadataRoute.Sitemap = cmsPages
    .filter((page) => page.robots_index !== false && isValidSlug(page.slug))
    .map((page) => ({
      url: `${siteUrl}/${page.slug}`,
      lastModified: new Date(page.updated_at),
    }));

  return [...staticEntries, ...propertyEntries, ...postEntries, ...cmsEntries];
}
