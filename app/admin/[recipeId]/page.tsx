import { Suspense } from "react";
import EditRecipeServer from "./_components/editRecipeServer";

export default function page({ params }: { params: Promise<{ recipeId: string }> }) {
    return (
        <Suspense fallback={"Loading..."}>
            <EditRecipeServer params={params} />
        </Suspense>
    )
}