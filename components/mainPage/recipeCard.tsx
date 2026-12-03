import { Card } from "@/components/ui/card";
import { Recipe } from "@/lib/types";
import { Tags } from "@/components/recipes/tags";
import { BreadCrumbs } from "@/components/recipes/breadCrumbs";

interface RecipeCardProps {
    recipe: Omit<Recipe, "ingredients" | "instructions" | "note">;
}

export const RecipeCard = ({ recipe }: RecipeCardProps) => {
    return (
        <Card className="flex flex-col gap-2 p-4 h-full w-full">
            <Tags tags={recipe.tags} />

            <h3 className="text-xl line-clamp-2 shrink-0">{recipe.name}</h3>
            <p className="line-clamp-2 shrink-0">{recipe.description}</p>
            <BreadCrumbs breadcrumbs={recipe.breadcrumb} />
        </Card>
    );
};