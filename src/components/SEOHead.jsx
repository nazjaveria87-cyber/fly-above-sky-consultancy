import { useEffect } from "react";

/**
 * Utility component to dynamically set page title and SEO meta descriptions
 */
export default function SEOHead({ title, exactTitle = false, description, keywords, canonical }) {
  useEffect(() => {
    // Set document title
    const fullTitle = title
      ? exactTitle
        ? title
        : `${title} | Fly Above Sky Consultancy`
      : "Fly Above Sky Consultancy | Study in Italy & China | Fully Funded Scholarships";
    document.title = fullTitle;

    // Update meta description
    if (description) {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement("meta");
        metaDesc.setAttribute("name", "description");
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute("content", description);
    }

    // Update meta keywords
    if (keywords) {
      let metaKw = document.querySelector('meta[name="keywords"]');
      if (!metaKw) {
        metaKw = document.createElement("meta");
        metaKw.setAttribute("name", "keywords");
        document.head.appendChild(metaKw);
      }
      metaKw.setAttribute("content", keywords);
    }

    // Update canonical link
    if (canonical) {
      let linkCanonical = document.querySelector('link[rel="canonical"]');
      if (!linkCanonical) {
        linkCanonical = document.createElement("link");
        linkCanonical.setAttribute("rel", "canonical");
        document.head.appendChild(linkCanonical);
      }
      linkCanonical.setAttribute("href", canonical);
    }
  }, [title, exactTitle, description, keywords, canonical]);

  return null;
}
