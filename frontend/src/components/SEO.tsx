import { useEffect } from "react";

type SEOProps = {
  title: string;
  description: string;
  path: string;
  keywords?: string;
};

const SITE_NAME = "Akhil & Co.";
const ORIGIN = "https://akhilco.in";

function setMeta(attribute: "name" | "property", key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
}

export default function SEO({ title, description, path, keywords }: SEOProps) {
  useEffect(() => {
    const canonicalUrl = `${ORIGIN}${path}`;
    document.title = title;
    setMeta("name", "description", description);
    setMeta("name", "robots", "index,follow,max-image-preview:large");
    if (keywords) setMeta("name", "keywords", keywords);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:site_name", SITE_NAME);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", canonicalUrl);
    setMeta("property", "og:image", `${ORIGIN}/images/hero-screen-desktop.jpg`);
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    const schemaId = "akhilco-organization-schema";
    let schema = document.getElementById(schemaId) as HTMLScriptElement | null;
    if (!schema) {
      schema = document.createElement("script");
      schema.id = schemaId;
      schema.type = "application/ld+json";
      document.head.appendChild(schema);
    }
    schema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "@id": `${ORIGIN}/#studio`,
      name: SITE_NAME,
      url: ORIGIN,
      image: `${ORIGIN}/images/hero-screen-desktop.jpg`,
      email: "info@akhilco.in",
      telephone: "+918055058662",
      description: "Creative web design and development studio building websites for businesses, restaurants, hotels, artists, musicians and professionals.",
      areaServed: ["India", "Worldwide"],
      sameAs: ["https://www.instagram.com/akhilco.in/"],
      priceRange: "₹2,999–₹34,999+",
      knowsAbout: ["Website design", "Web development", "Restaurant websites", "Hotel websites", "Artist portfolio websites", "Musician websites", "Search engine optimization"]
    });
  }, [title, description, path, keywords]);

  return null;
}
