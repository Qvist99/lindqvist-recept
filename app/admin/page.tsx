import { CreateRecipe } from "@/components/admin/createRecipe";
import { Suspense } from "react";

export default function AdminPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <CreateRecipe />
        </Suspense>
    )
}