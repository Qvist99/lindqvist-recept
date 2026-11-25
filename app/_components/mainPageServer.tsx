
import { getRecipes } from "@/lib/supabase/queries/recipes";
import { RecipeBrowser } from "@/components/ui/mainPage/recipeBrowser";
import { connection } from "next/server";

export default async function MainPageServer() {
    await connection();
    const recipes = getRecipes().then(({ data, error }) => {
        if (error) {
            throw new Error(error.message);
        }

        return data;
    });

    return (
        <RecipeBrowser recipes={recipes} />
    );
}

