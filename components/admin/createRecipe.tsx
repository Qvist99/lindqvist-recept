"use client"
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { isDraftEmpty, toRecipeInsert, draftFromExtraction } from "@/lib/recipes/draft"
import { UploadCard } from "@/components/admin/uploadCard/uploadCard"
import { PublishBar } from "@/components/admin/publishBar/publishBar"
import { insertRecipe } from "@/lib/supabase/queries/recipes"
import { extractRecipe } from "@/app/admin/actions";
import { RecipeForm } from "@/components/admin/recipeForm"
import { useRecipeEditor } from "@/lib/hooks/useRecipeEditor"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"


export const CreateRecipe = () => {
    const { state, dispatch, extracting, remaining, valid } = useRecipeEditor();

    const [files, setFiles] = useState<File[]>([]);
    const [pasted, setPasted] = useState("");
    const [publishing, startPublish] = useTransition();
    const [publishError, setPublishError] = useState<string | null>(null);
    const router = useRouter();

    const canExtract = !extracting && isDraftEmpty(state.draft) && (files.length > 0 || pasted.trim() !== "")


    async function handleExtract() {
        dispatch({ type: "extract_started" });

        const body = new FormData();

        files.forEach((file) => body.append("images", file));
        body.append("text", pasted);

        try {
            const res = await extractRecipe(body);

            if (!res.ok) {
                dispatch({ type: "extract_failed", error: res.error })
                return;
            }

            const { draft, flags } = draftFromExtraction({ recipe: res.recipe, flags: res.flags })
            dispatch({ type: "extract_succeeded", draft, flags });

        } catch (err) {
            dispatch({ type: "extract_failed", error: "Något gick fel. Försök igen eller fyll i receptet för hand." });
        }
    }

    function handlePublish() {
        setPublishError(null);
        startPublish(async () => {
            const { data, error } = await insertRecipe(toRecipeInsert(state.draft));
            if (error) {
                setPublishError(error.message);
            }

            if (data) {
                router.push(`/recipe/${data.id}`);
            }
        })
    }

    function handleClear() {
        dispatch({ type: "clear" });
        setFiles([]);
        setPasted("");
    }

    return (
        <div className="flex flex-col gap-6">
            <Link href={`/`} className="text-primary flex items-center gap-2 underline">
                <ChevronLeft size={16} />
                Tillbaka till recept
            </Link>
            <div className="grid gap-6 lg:grid-cols-[4fr_8fr] pb-12">
                <UploadCard
                    files={files}
                    onFilesChange={setFiles}
                    text={pasted}
                    onTextChange={setPasted}
                    canExtract={canExtract}
                    extracting={extracting}
                    onExtract={handleExtract}
                    onClear={handleClear}
                    error={null}
                />

                <RecipeForm state={state} dispatch={dispatch} extracting={extracting}>
                    <PublishBar
                        remaining={remaining}
                        valid={valid}
                        publishing={publishing}
                        error={publishError}
                        onPublish={handlePublish}
                        onDiscard={handleClear}
                    />
                </RecipeForm>
            </div>
        </div>

    )
}

