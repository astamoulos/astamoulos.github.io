import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";

const commonFields = {
  title: z.string(),
  description: z.string(),
  meta_title: z.string().optional(),
  // z.coerce.date() handles both Date objects and ISO string dates from frontmatter (Zod 4)
  date: z.coerce.date().optional(),
  image: z.string().optional(),
  draft: z.boolean(),
};

// Post collection schema
const blogCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "src/content/blog" }),
  schema: z.object({
    title: z.string(),
    meta_title: z.string().optional(),
    description: z.string().optional(),
    date: z.coerce.date().optional(),
    image: z.string().optional(),
    author: z.string().default("Admin"),
    // Use factory functions for mutable array defaults (Zod 4 best practice)
    categories: z.array(z.string()).default(() => ["others"]),
    tags: z.array(z.string()).default(() => ["others"]),
    draft: z.boolean().optional(),
  }),
});

// Pages collection schema
const pagesCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "src/content/pages" }),
  schema: z.object({
    ...commonFields,
  }),
});

// about collection schema
const aboutCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "src/content/about" }),
  schema: z.object({
    ...commonFields,
  }),
});

// contact collection schema
const contactCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "src/content/contact" }),
  schema: z.object({
    ...commonFields,
  }),
});

// services collection schema
const servicesCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "src/content/services" }),
  schema: z.object({
    ...commonFields,
    intro: z.string(),
    steps_title: z.string(),
    steps: z.array(z.object({ title: z.string(), content: z.string() })),
    packages_title: z.string(),
    packages: z.array(
      z.object({
        title: z.string(),
        items: z.array(z.string()),
      }),
    ),
    cta: z.object({ title: z.string(), label: z.string(), link: z.string() }),
  }),
});

const link = z.object({ label: z.string(), link: z.string() });

// Homepage collection schema
const homepageCollection = defineCollection({
  loader: glob({ pattern: "**/-*.{md,mdx}", base: "src/content/homepage" }),
  schema: z.object({
    banner: z.object({ title: z.string(), content: z.string(), button: link }),
    statement: z.object({
      title: z.string(),
      content: z.string(),
      image: z.string(),
      image_alt: z.string(),
    }),
    about: z.object({ title: z.string(), content: z.string(), button: link }),
    features_title: z.string(),
    features: z.array(
      z.object({
        title: z.string(),
        art: z.enum(["pear", "grapes", "broccoli"]),
        content: z.string(),
        bulletpoints: z.array(z.string()),
      }),
    ),
  }),
});

// Testimonials Section collection schema
const testimonialSectionCollection = defineCollection({
  loader: glob({
    pattern: "testimonial.{md,mdx}",
    base: "src/content/sections",
  }),
  schema: z.object({
    enable: z.boolean(),
    title: z.string(),
    rating: z.string(),
    count: z.string(),
    link: z.string(),
    testimonials: z.array(z.object({ name: z.string(), content: z.string() })),
  }),
});

// Export collections
export const collections = {
  // Pages
  homepage: homepageCollection,
  blog: blogCollection,
  pages: pagesCollection,
  about: aboutCollection,
  contact: contactCollection,
  services: servicesCollection,

  // sections
  testimonialSection: testimonialSectionCollection,
};
