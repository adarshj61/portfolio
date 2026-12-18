import { useEffect } from "react";
import { DEFAULT_SEO, generateStructuredData } from "../data/seoConfig";

/**
 * Helper to update or append a <meta> element in document.head
 */
function setMetaTag(selectorAttribute, selectorValue, content) {
  if (!content) return;
  let element = document.head.querySelector(`meta[${selectorAttribute}="${selectorValue}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(selectorAttribute, selectorValue);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

/**
 * Helper to update or append a <link> element in document.head
 */
function setLinkTag(rel, href) {
  if (!href) return;
  let element = document.head.querySelector(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", rel);
    document.head.appendChild(element);
  }
  element.setAttribute("href", href);
}

/**
 * Helper to update or append the JSON-LD <script> element in document.head
 */
function setJsonLdScript(id, data) {
  let element = document.getElementById(id);
  if (!element) {
    element = document.createElement("script");
    element.id = id;
    element.type = "application/ld+json";
    document.head.appendChild(element);
  }
  element.textContent = JSON.stringify(data, null, 2);
}

/**
 * SEO Component
 * Manages document metadata, Open Graph, Twitter cards, canonical link, and JSON-LD structured data.
 * Safe for React 19 and Vite with zero extra external dependencies and zero duplicate tags.
 */
export default function SEO({
  title = DEFAULT_SEO.title,
  description = DEFAULT_SEO.description,
  canonical = DEFAULT_SEO.siteUrl,
  image = DEFAULT_SEO.image,
  imageAlt = DEFAULT_SEO.imageAlt,
  type = DEFAULT_SEO.type,
  keywords = DEFAULT_SEO.keywords,
  jsonLd = null,
}) {
  useEffect(() => {
    // 1. Page Title
    if (title) {
      document.title = title;
    }

    // 2. Primary Meta Tags
    setMetaTag("name", "description", description);
    if (Array.isArray(keywords)) {
      setMetaTag("name", "keywords", keywords.join(", "));
    } else if (typeof keywords === "string") {
      setMetaTag("name", "keywords", keywords);
    }
    setMetaTag("name", "author", DEFAULT_SEO.author);
    setMetaTag(
      "name",
      "robots",
      "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
    );
    setMetaTag(
      "name",
      "googlebot",
      "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
    );

    // 3. Canonical URL
    setLinkTag("canonical", canonical);

    // 4. Open Graph Tags
    setMetaTag("property", "og:title", title);
    setMetaTag("property", "og:description", description);
    setMetaTag("property", "og:url", canonical);
    setMetaTag("property", "og:site_name", DEFAULT_SEO.siteName);
    setMetaTag("property", "og:type", type);
    setMetaTag("property", "og:locale", DEFAULT_SEO.locale);
    setMetaTag("property", "og:image", image);
    setMetaTag("property", "og:image:alt", imageAlt);

    // 5. Twitter Card Tags
    setMetaTag("name", "twitter:card", DEFAULT_SEO.twitterCard);
    setMetaTag("name", "twitter:title", title);
    setMetaTag("name", "twitter:description", description);
    setMetaTag("name", "twitter:image", image);
    setMetaTag("name", "twitter:image:alt", imageAlt);
    if (DEFAULT_SEO.twitterCreator) {
      setMetaTag("name", "twitter:creator", DEFAULT_SEO.twitterCreator);
    }

    // 6. JSON-LD Structured Data
    const structuredData =
      jsonLd ||
      generateStructuredData({
        title,
        description,
        siteUrl: canonical,
        image,
      });
    setJsonLdScript("schema-structured-data", structuredData);
  }, [title, description, canonical, image, imageAlt, type, keywords, jsonLd]);

  return null;
}
