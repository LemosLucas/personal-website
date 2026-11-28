import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const experienceCollection = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/experiences" }),
  schema: z.object({
    position: z.number().nonnegative(),
    company: z.string(),
    startYear: z.number().min(1994).max(2094),
    endYear: z.number().min(1994).max(2094).optional(),
    taskList: z.array(z.string()).max(5),
    hardSkills: z.array(z.string()).max(15),
    softSkills: z.array(z.string()).max(15),
    tools: z.array(z.string()).optional(),
    projects: z
      .array(
        z.object({
          name: z.string(),
          url: z.string().optional(),
        }),
      )
      .optional(),
  }),
});

const blogPostCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/posts" }),
  schema: z.object({
    author: z.string().default("Lucas Lemos"),
    title: z.string().max(100, "Title must be less than 100 characters."),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()),
    category: z.string(),
    image: z.string().optional(),
  }),
});

export const collections = {
  experiences: experienceCollection,
  posts: blogPostCollection,
};
