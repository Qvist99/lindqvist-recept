import { Recipe } from "@/lib/types";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Tags } from "@/components/recipes/tags"
import { IngredientsCard } from "@/components/recipe/ingredientsCard";
import { InstructionsCard } from "@/components/recipe/instructionsCard";
import { NotesCard } from "@/components/recipe/notesCard";
import { BreadCrumbs } from "@/components/recipes/breadCrumbs";
import type { User } from "@supabase/supabase-js"

interface RecipeViewProps {
    recipe: Recipe;
    user: User | null
}

export const RecipeView = ({ recipe, user }: RecipeViewProps) => {

    return (
        <div className="pb-8">
            <div className="flex justify-between items-center">
                <Link href='/' className="text-primary flex items-center gap-2 underline">
                    <ChevronLeft size={16} />
                    Alla recept
                </Link>
                {user && (
                    <Link className="cursor-pointer bg-primary px-2.5 py-0 h-8 inline-flex items-center text-primary-foreground rounded-lg text-sm font-semibold" href={`/admin/${recipe.id}`}>
                        Redigera
                    </Link>

                )}

            </div>
            <div className="flex flex-col gap-2 mt-6 w-full">
                <Tags tags={recipe.tags} />

                <h1 className="text-4xl leading-8">{recipe.name}</h1>
                <BreadCrumbs breadcrumbs={recipe.breadcrumb} />

            </div>


            <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[4fr_8fr] mt-4">
                <IngredientsCard ingredients={recipe.ingredients} />
                <InstructionsCard instructions={recipe.instructions} />
                {recipe.note && (
                    <NotesCard note={recipe.note} />
                )}
            </div>


        </div>
    );
};