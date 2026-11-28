import { z } from "zod";
import { RECIPE_TAGS, type RecipeTag } from "@/lib/types";

const TAG_VALUES = RECIPE_TAGS.map((t) => t.value) as [RecipeTag, ...RecipeTag[]];

export const recipeInsertSchema = z.object({
    name: z.string().trim().min(1, "Titel saknas").max(100),
    description: z.string().trim().max(140).nullable(),
    tags: z.array(z.enum(TAG_VALUES)).min(1, "Välj minst en tagg"),
    ingredients: z
        .array(
            z.object({
                group: z.string().trim(),
                items: z
                    .array(
                        z.object({
                            item: z.string().trim().min(1),
                            amount: z.string().trim(),
                            unit: z.string().trim(),
                        })
                    )
                    .min(1),
            })
        )
        .min(1, "Minst en ingrediens krävs"),
    instructions: z.array(z.string().trim().min(1)).min(1, "Minst ett steg krävs"),
    note: z.string().trim().nullable(),
    breadcrumb: z.object({ time: z.string().nullable(), amount: z.string().nullable() }).nullable(),
});