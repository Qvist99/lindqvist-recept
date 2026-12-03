import { getRecipeById } from "@/lib/supabase/queries/recipes";
import { redirect } from "next/navigation";
import { RecipeView } from "@/components/recipe/recipeView";
import { connection } from "next/server";
import { getUser } from "@/lib/supabase/queries/auth";

interface RecipeServerProps {
    params: Promise<{ recipeId: string }>;
}


export default async function RecipeServer({ params }: RecipeServerProps) {
    await connection();
    const { recipeId } = await params;

    const [{ data: { user } }, { data: recipeData, error: recipeError }] = await Promise.all([
        getUser(),
        getRecipeById(recipeId)
    ]);

    if (recipeError) {
        //Should redirect to some sort of error page in the future
        console.error(recipeError.message);
        redirect("/");
    }

    return (
        <div>
            <RecipeView recipe={recipeData} user={user} />
        </div>
    );
}