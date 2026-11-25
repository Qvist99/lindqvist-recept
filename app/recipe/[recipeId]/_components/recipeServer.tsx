import { getRecipeById } from "@/lib/supabase/queries/recipes";
import { redirect } from "next/navigation";
import { RecipeView } from "@/components/ui/recipe/recipeView";
import { connection } from "next/server";

interface RecipeServerProps {
    params: Promise<{ recipeId: string }>;
}


export default async function RecipeServer({ params }: RecipeServerProps) {
    await connection();
    const { recipeId } = await params;
    const { data, error } = await getRecipeById(recipeId);

    if (error) {
        //Should redirect to some sort of error page in the future
        console.error(error.message);
        redirect("/");
    }

    return (
        <div>
            <RecipeView recipe={data} />
        </div>
    );
}