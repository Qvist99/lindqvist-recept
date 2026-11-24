import { Card } from "@/components/ui/card";
import { Recipe, Breadcrumb } from "@/lib/types";
import { Tags } from "@/components/ui/tags";

interface RecipeCardProps {
    recipe: Omit<Recipe, "ingredients" | "instructions" | "notes">;
}

export const RecipeCard = ({ recipe }: RecipeCardProps) => {
    return (
        <Card className="flex flex-col gap-2 p-4">
            <Tags tags={recipe.tags} />

            <h3 className="text-xl ">{recipe.name}</h3>
            <p className="line-clamp-2">{recipe.description}</p>
            <BreadCrumbs breadcrumbs={recipe.breadcrumbs} />
        </Card>
    );
};


function BreadCrumbs({ breadcrumbs }: { breadcrumbs: Breadcrumb }) {
    const amount = breadcrumbs.amount;
    const time = breadcrumbs.time;


    return (
        <div className="flex gap-2 items-center mt-auto">
            <span className="text-sm text-muted-foreground"> {time}</span>
            {time && amount && <span className="text-sm text-muted-foreground">-</span>}
            <span className="text-sm text-muted-foreground">{amount} </span>
        </div>
    );
}