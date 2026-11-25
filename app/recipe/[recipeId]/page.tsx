import { Suspense } from "react";
import RecipeServer from "./_components/recipeServer";

export default function page({ params }: { params: Promise<{ recipeId: string }> }) {
    return (
        <Suspense fallback={"Loading..."}>
            <div className="overflow-hidden px-1">
                <RecipeServer params={params} />
            </div>
        </Suspense>
    )
}




