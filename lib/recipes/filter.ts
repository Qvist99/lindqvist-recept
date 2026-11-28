import { RecipeItem, RecipeTag } from "@/lib/types";

export function filterRecipes(recipes: RecipeItem[], query: string, filters: RecipeTag[]) {
    const q = query.trim().toLowerCase();
    return recipes.filter((r) => {
        const matchesQuery = !q || r.name.toLowerCase().includes(q);
        const matchesFilters = filters.every((f) => r.tags.includes(f));
        return matchesQuery && matchesFilters;
    });
}