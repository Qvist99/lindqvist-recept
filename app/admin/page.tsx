import { RecipeEditor } from "@/components/admin/recipeEditor";
import { Suspense } from "react";

export default function AdminPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <RecipeEditor />
        </Suspense>
    )
}