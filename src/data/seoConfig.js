import { PROFILE } from "./profile";
import { skillCategories } from "./skills";

/**
 * Centralized SEO Configuration
 * Easily updated via environment variable VITE_SITE_URL or directly in this file.
 */
export const SITE_URL =
  (typeof import.meta !== "undefined" && import.meta.env?.VITE_SITE_URL) ||
  "https://adarshjaiswal.vercel.app";

// Flattened list of real skills from the skills dataset
export const ALL_SKILLS = skillCategories.flatMap((category) => category.skills);

export const DEFAULT_SEO = {
  title: "Adarsh Jaiswal | Full-Stack Web Developer & Computer Science Student",
  description:
    "Adarsh Jaiswal is a Computer Science Engineering student and full-stack web developer building modern, responsive, and useful web applications with React, Node.js, and modern web technologies.",
  siteUrl: SITE_URL,
  siteName: "Adarsh Jaiswal Portfolio",
  author: PROFILE.name,
  locale: "en_US",
  type: "website",
  image: `${SITE_URL}/profile.webp`,
  imageAlt: "Adarsh Jaiswal — Full-Stack Web Developer",
  twitterCard: "summary_large_image",
  twitterCreator: "@adarshj61",
  keywords: [
    "Adarsh Jaiswal",
    "Adarsh Jaiswal portfolio",
    "Full-Stack Web Developer",
    "Computer Science Engineering student",
    "React developer",
    "MERN stack developer",
    "Frontend Developer",
    "Backend Developer",
    "Node.js Developer",
    "JavaScript Developer",
    "Nashik Developer",
    "Sandip University",
    ...ALL_SKILLS,
  ],
};

/**
 * Generates Schema.org JSON-LD structured data (Person and ProfilePage)
 * using real details from profile.js and skills.js.
 */
export function generateStructuredData(customData = {}) {
  const url = customData.siteUrl || DEFAULT_SEO.siteUrl;
  const imageUrl = customData.image || DEFAULT_SEO.image;
  const description = customData.description || DEFAULT_SEO.description;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${url}#person`,
        name: PROFILE.name,
        givenName: "Adarsh",
        familyName: "Jaiswal",
        jobTitle: "Full-Stack Web Developer",
        description: description,
        url: url,
        image: imageUrl,
        email: PROFILE.emailUrl,
        alumniOf: {
          "@type": "EducationalOrganization",
          name: PROFILE.university,
        },
        hasCredential: {
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "degree",
          name: PROFILE.degree,
        },
        knowsAbout: [
          "Full-Stack Web Development",
          "Frontend Web Development",
          "Backend Web Development",
          "MERN Stack",
          "REST API Architecture",
          ...ALL_SKILLS,
        ],
        sameAs: [
          PROFILE.github,
          PROFILE.linkedin,
          "https://www.instagram.com/adarshj61/",
          PROFILE.resume,
        ].filter(Boolean),
      },
      {
        "@type": "ProfilePage",
        "@id": `${url}#webpage`,
        url: url,
        name: customData.title || DEFAULT_SEO.title,
        description: description,
        inLanguage: "en-US",
        isPartOf: {
          "@type": "WebSite",
          "@id": `${url}#website`,
          url: url,
          name: DEFAULT_SEO.siteName,
          description: description,
          publisher: {
            "@id": `${url}#person`,
          },
        },
        about: {
          "@id": `${url}#person`,
        },
        mainEntity: {
          "@id": `${url}#person`,
        },
      },
    ],
  };
}
