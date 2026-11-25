
import { RecipeItem, RecipeTag } from "@/lib/types";
import { use, useMemo } from "react";
import { filterRecipes } from "@/lib/recipes/filter";

export function useFilteredRecipes(promise: Promise<RecipeItem[]>, query: string, filters: RecipeTag[]) {
    const recipes = use(promise);
    return useMemo(() => filterRecipes(recipes, query, filters), [recipes, query, filters]);
}