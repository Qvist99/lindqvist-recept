import { EditRecipe } from "@/components/admin/editRecipe";
import { getRecipeById } from "@/lib/supabase/queries/recipes";
import { redirect } from "next/navigation";
import { connection } from "next/server";



export default async function EditRecipeServer({ params }: { params: Promise<{ recipeId: string }> }) {
    await connection();
    const { recipeId } = await params;

    const { data: recipeData, error: recipeError } = await getRecipeById(recipeId);

    if (recipeError) {
        //Handle better in future
        console.error(recipeError.message);
        redirect("/");
    }

    return (
        <div>
            <EditRecipe recipe={recipeData} />
        </div>
    );
}