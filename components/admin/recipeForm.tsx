"use client"
import { BasicsSection } from "@/components/admin/basicsSection/basicsSection"
import { BreadcrumbSection } from "@/components/admin/breadcrumbSection/breadcrumbsSection"
import { IngredientsSection } from "@/components/admin/ingredientsSection/ingredientsSection"
import { InstructionsSection } from "@/components/admin/instructionsSection/instructionsSection"
import { NoteSection } from "@/components/admin/noteSection/noteSection"
import { needsReview, type EditorState } from "@/lib/recipes/editor-reducer"
import { type ReactNode, type Dispatch, createContext, useContext } from "react"
import type { Action } from "@/lib/recipes/editor-reducer"


interface RecipeFormProps {
    state: EditorState;
    dispatch: Dispatch<Action>;
    extracting: boolean;
    children: ReactNode;
}

const DispatchContext = createContext<Dispatch<Action> | null>(null);

export function useEditorDispatch() {
    const ctx = useContext(DispatchContext);
    if (!ctx) throw new Error("Must be used inside <RecipeEditor>")
    return ctx;
}


export const RecipeForm = ({ state, dispatch, extracting, children }: RecipeFormProps) => {
    return (
        <DispatchContext value={dispatch}>

            <fieldset disabled={extracting} className="flex flex-col gap-4">
                <BasicsSection
                    draft={state.draft}
                    flag={needsReview(state, "basics")}
                />
                <BreadcrumbSection
                    draft={state.draft}
                    flag={needsReview(state, "breadcrumb")}
                />
                <IngredientsSection
                    groups={state.draft.ingredients}
                    flag={needsReview(state, "ingredients")}
                />
                <InstructionsSection
                    instructions={state.draft.instructions}
                    flag={needsReview(state, "instructions")} />
                <NoteSection
                    note={state.draft.note}
                    flag={needsReview(state, "note")}
                />
                {/* publish bar or edit bar */}
                {children}

            </fieldset>
        </DispatchContext>

    );
};