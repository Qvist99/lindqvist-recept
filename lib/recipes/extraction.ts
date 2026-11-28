import { z } from "zod";
import { RECIPE_TAGS } from "@/lib/types";
import type { Section } from "@/lib/recipes/draft";
import type { Flag } from "@/lib/recipes/editor-reducer";

export const SECTIONS = ["basics", "breadcrumb", "ingredients", "instructions", "note"] as const;
export const TAG_VALUES = RECIPE_TAGS.map((t) => t.value);

export const extractionSchema = z.object({
    title: z.string(),
    description: z.string(),
    tags: z.array(z.enum(TAG_VALUES as [string, ...string[]])),
    time: z.string(),
    amount: z.string(),
    ingredients: z.array(
        z.object({
            name: z.string(),
            items: z.array(z.object({ item: z.string(), amount: z.string(), unit: z.string() })),
        })
    ),
    instructions: z.array(z.string()),
    note: z.string().default(""),
    flags: z.array(z.object({ section: z.string(), message: z.string(), fields: z.array(z.string()).optional() })),
});


export type ExtractionPayload = z.infer<typeof extractionSchema>;
export type ExtractedRecipe = Omit<z.infer<typeof extractionSchema>, "flags">;


export type ExtractionResult = {
    recipe: ExtractedRecipe;
    flags: Partial<Record<Section, Flag>>;
};