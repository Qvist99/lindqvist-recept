"use client"
import { createContext, useContext, useState, useReducer, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { Dispatch } from "react";
import type { Action } from "@/lib/recipes/editor-reducer"
import { editorReducer, initialState, needsReview, unresolved } from "@/lib/recipes/editor-reducer"
import { isDraftEmpty, canPublish, toRecipeInsert, draftFromExtraction } from "@/lib/recipes/draft"
import { UploadCard } from "@/components/admin/uploadCard/uploadCard"
import { BasicsSection } from "@/components/admin/basicsSection/basicsSection"
import { BreadcrumbSection } from "@/components/admin/breadcrumbSection/breadcrumbsSection"
import { IngredientsSection } from "@/components/admin/ingredientsSection/ingredientsSection"
import { InstructionsSection } from "@/components/admin/instructionsSection/instructionsSection"
import { NoteSection } from "@/components/admin/noteSection/noteSection"
import { PublishBar } from "@/components/admin/publishBar/publishBar"
import { insertRecipe } from "@/lib/supabase/queries/recipes"
import { extractRecipe } from "@/app/admin/actions";


const DispatchContext = createContext<Dispatch<Action> | null>(null);


export function useEditorDispatch() {
    const ctx = useContext(DispatchContext);
    if (!ctx) throw new Error("Must be used inside <RecipeEditor>")
    return ctx;
}


export const RecipeEditor = () => {
    const [state, dispatch] = useReducer(editorReducer, undefined, initialState)
    const [files, setFiles] = useState<File[]>([]);
    const [pasted, setPasted] = useState("");
    const [publishing, startPublish] = useTransition();
    const [publishError, setPublishError] = useState<string | null>(null);
    const router = useRouter();

    const extracting = state.status === "extracting";
    const canExtract = !extracting && isDraftEmpty(state.draft) && (files.length > 0 || pasted.trim() !== "")
    const remaining = unresolved(state).length;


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
        <DispatchContext value={dispatch}>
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

                <fieldset disabled={extracting} className="flex flex-col gap-4">
                    <BasicsSection draft={state.draft} flag={needsReview(state, "basics")} />
                    <BreadcrumbSection draft={state.draft} flag={needsReview(state, "breadcrumb")} />
                    <IngredientsSection groups={state.draft.ingredients} flag={needsReview(state, "ingredients")} />
                    <InstructionsSection instructions={state.draft.instructions} flag={needsReview(state, "instructions")} />
                    <NoteSection note={state.draft.note} flag={needsReview(state, "note")} />
                    <PublishBar
                        remaining={remaining}
                        valid={canPublish(state)}
                        publishing={publishing}
                        error={publishError}
                        onPublish={handlePublish}
                        onDiscard={handleClear}
                    />
                </fieldset>
            </div>
        </DispatchContext>
    )




}

