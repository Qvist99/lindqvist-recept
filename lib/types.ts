import { Database } from "@/lib/supabase/merged-types";

export const RECIPE_TAGS = [
    { value: "frukost", label: "Frukost" },
    { value: "lunch", label: "Lunch" },
    { value: "middag", label: "Middag" },
    { value: "dessert", label: "Dessert" },
    { value: "soppa", label: "Soppa" },
    { value: "brod", label: "Bröd" },
    { value: "bakverk", label: "Bakverk" },
    { value: "drycker", label: "Drycker" },
    { value: "snack", label: "Snack" },
] as const;

export type RecipeTag = typeof RECIPE_TAGS[number]["value"];

export type Ingredient = {
    group: string;
    items: {
        item: string;
        amount: string | null;
        unit: string | null;
    }[];
}

export type Breadcrumb = {
    time: string | null;
    amount: string | null;
}

export type Instructions = string[];

export type Notes = string[];

export type Recipe = Database["public"]["Tables"]["recipes"]["Row"];

export type RecipeItem = Omit<Recipe, "ingredients" | "instructions" | "note">;