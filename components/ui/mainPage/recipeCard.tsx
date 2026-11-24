import { Card } from "@/components/ui/card";
import { Recipe } from "@/lib/types";
import { Tags } from "@/components/ui/tags";

interface RecipeCardProps {
    recipe: Omit<Recipe, "ingredients" | "instructions" | "notes">;
}

export const RecipeCard = ({ recipe }: RecipeCardProps) => {
    return (
        <Card>
            <Tags tags={recipe.tags} />
            <h2>{recipe.name}</h2>
            <p>{recipe.description}</p>
        </Card>
    );
};
