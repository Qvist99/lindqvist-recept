import { Recipe } from "@/lib/types";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Tags } from "@/components/recipes/tags"
import { IngredientsCard } from "@/components/recipe/ingredientsCard";
import { InstructionsCard } from "@/components/recipe/instructionsCard";
import { NotesCard } from "@/components/recipe/notesCard";
import { BreadCrumbs } from "@/components/recipes/breadCrumbs";

interface RecipeViewProps {
    recipe: Recipe;
}

export const RecipeView = ({ recipe }: RecipeViewProps) => {
    return (
        <div className="pb-8">
            <Link href='/' className="text-primary flex items-center gap-2 underline">
                <ChevronLeft size={16} />
                Alla recept
            </Link>


            <div className="flex flex-col gap-2 mt-6">
                <Tags tags={recipe.tags} />
                <h1 className="text-4xl leading-8">{recipe.name}</h1>
                <BreadCrumbs breadcrumbs={recipe.breadcrumbs} />
            </div>

            <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[4fr_8fr] mt-4">
                <IngredientsCard ingredients={recipe.ingredients} />
                <InstructionsCard instructions={recipe.instructions} />
                {recipe.notes && (
                    <NotesCard notes={recipe.notes} />
                )}
            </div>


        </div>
    );
};