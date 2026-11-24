import { getRecipes } from "@/lib/supabase/queries/recipes";
import { RecipeBrowser } from "@/components/ui/mainPage/recipeBrowser";

export default function Home() {
  const recipes = getRecipes().then(({ data, error }) => {
    if (error) {
      throw new Error(error.message);
    }

    return data;
  });

  return (
    <div className="mt-8 px-1 overflow-hidden">
      <RecipeBrowser recipes={recipes} />
    </div>
  );
}
