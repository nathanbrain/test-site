import { defineCollection, z } from 'astro:content';

const ingredientSchema = z.object({
  qty: z.string().optional(),
  unit: z.string().optional(),
  item: z.string(),
  notes: z.string().optional(),
});

const instructionSchema = z.object({
  step: z.number(),
  text: z.string(),
  timing: z.string().optional(),
});

const nutritionSchema = z.object({
  calories: z.number().optional(),
  protein: z.string().optional(),
  carbs: z.string().optional(),
  fat: z.string().optional(),
  fiber: z.string().optional(),
  disclaimer: z.string().optional(),
});

const imageAttributionSchema = z.object({
  source: z.string(),
  author: z.string(),
  license: z.string(),
  link: z.string(),
  notes: z.string().optional(),
});

export const recipeCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(),
    cuisine: z.string(),
    region: z.string().optional(),
    country: z.string(),
    course: z.enum(['breakfast', 'lunch', 'dinner', 'snack', 'dessert', 'drink', 'side', 'appetizer', 'condiment']),
    difficulty: z.enum(['easy', 'medium', 'hard']),
    prepMinutes: z.number(),
    cookMinutes: z.number(),
    totalMinutes: z.number(),
    servings: z.number(),
    headnote: z.string(),
    ingredients: z.array(z.union([
      z.object({ section: z.string(), items: z.array(ingredientSchema) }),
      ingredientSchema,
    ])),
    instructions: z.array(instructionSchema),
    tips: z.array(z.string()),
    variations: z.array(z.string()),
    equipment: z.array(z.string()),
    pairings: z.array(z.string()),
    dietTags: z.array(z.string()),
    allergens: z.array(z.string()),
    nutritionEstimate: nutritionSchema.optional(),
    image: z.string(),
    imageAttribution: imageAttributionSchema,
    keywords: z.array(z.string()),
    datePublished: z.string(),
    featured: z.boolean().optional(),
  }),
});

export const blogCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(),
    description: z.string(),
    author: z.string(),
    datePublished: z.string(),
    tags: z.array(z.string()),
    image: z.string().optional(),
    imageAttribution: imageAttributionSchema.optional(),
    relatedRecipes: z.array(z.string()).optional(),
    featured: z.boolean().optional(),
  }),
});

export const collections = {
  recipes: recipeCollection,
  blog: blogCollection,
};
