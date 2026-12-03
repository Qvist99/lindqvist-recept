import { canPublish, type RecipeDraft } from "@/lib/recipes/draft"
import { useReducer } from "react";
import { editorReducer, initialState, unresolved } from "@/lib/recipes/editor-reducer"

export function useRecipeEditor(initialDraft?: RecipeDraft) {
    const [state, dispatch] = useReducer(editorReducer, initialDraft, initialState)

    const extracting = state.status === "extracting";
    const remaining = unresolved(state).length;
    const valid = canPublish(state);

    return { state, dispatch, extracting, remaining, valid }

}