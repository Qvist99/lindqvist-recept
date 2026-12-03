"use client"
import { RecipeForm } from "@/components/admin/recipeForm"
import { useRecipeEditor } from "@/lib/hooks/useRecipeEditor"
import type { Recipe } from "@/lib/types"
import { draftFromRecipe, toRecipeInsert } from "@/lib/recipes/draft"
import { EditBar } from "@/components/admin/editBar/editBar"
import { useTransition, useState } from "react"
import { updateRecipe, deleteRecipe } from "@/lib/supabase/queries/recipes"
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";



interface EditRecipeProps {
    recipe: Recipe;
}

export const EditRecipe = ({ recipe }: EditRecipeProps) => {
    const router = useRouter();
    const initialState = draftFromRecipe(recipe);
    const [publishing, startPublishing] = useTransition();
    const [publishError, setPublishError] = useState<string | null>(null);

    const { state, dispatch, valid } = useRecipeEditor(initialState);


    function onEdit() {
        startPublishing(async () => {
            const { data, error } = await updateRecipe(recipe.id, toRecipeInsert(state.draft));
            if (error) {
                setPublishError(error.message);
            }

            if (data) {
                router.push(`/recipe/${data.id}`);
            }
        });
    }

    function onReset() {
        dispatch({ type: "discard_changes", draft: initialState });
    }

    function onDelete() {
        startPublishing(async () => {
            const { error } = await deleteRecipe(recipe.id);
            if (error) {
                setPublishError(error.message);
            } else {
                router.push(`/`);
            }
        });
    }

    return (
        <div className="pb-12 flex flex-col gap-6">
            <Link href={`/recipe/${recipe.id}`} className="text-primary flex items-center gap-2 underline">
                <ChevronLeft size={16} />
                Tillbaka till receptet
            </Link>
            <RecipeForm state={state} dispatch={dispatch} extracting={publishing}>
                <EditBar
                    valid={valid}
                    publishing={publishing}
                    error={publishError}
                    onEdit={onEdit}
                    onReset={onReset}
                    onDelete={onDelete}
                />
            </RecipeForm>
        </div>
    )
}