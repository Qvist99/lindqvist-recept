import type { RecipeDraft, Section } from '@/lib/recipes/draft';
import { emptyDraft } from '@/lib/recipes/draft';
import { RecipeTag } from '@/lib/types';


export type Flag = { message: string; fields?: string[] }

export type EditorState = {
    draft: RecipeDraft;
    status: "idle" | "extracting" | "failed";
    error: string | null;
    flags: Partial<Record<Section, Flag>> // Flags values ai is unsure about after extraction
    accepted: Section[]; // flagged sections that the user has accepted
}


export const initialState = (initialDraft?: RecipeDraft): EditorState => ({
    draft: initialDraft ?? emptyDraft(),
    status: "idle",
    error: null,
    flags: {},
    accepted: []
})


type ListName = "instructions";

export type Action =
    | { type: "set_field"; field: "title" | "description" | "time" | "amount" | "note"; value: string }
    | { type: "set_tags"; tags: RecipeTag[] }
    | { type: "add_line"; list: ListName, id: string }
    | { type: "edit_line"; list: ListName; id: string; text: string }
    | { type: "remove_line"; list: ListName; id: string }
    | { type: "add_group"; id: string, name: string, itemId: string }
    | { type: "edit_group"; id: string; value: string }
    | { type: "remove_group"; id: string }
    | { type: "add_item"; groupId: string; id: string }
    | { type: "edit_item"; groupId: string; itemId: string; field: "item" | "amount" | "unit"; value: string }
    | { type: "remove_item"; groupId: string; itemId: string }
    | { type: "extract_started" }
    | { type: "extract_succeeded"; draft: RecipeDraft; flags: EditorState["flags"] }
    | { type: "extract_failed"; error: string }
    | { type: "accept"; section: Section }
    | { type: "clear" }
    | { type: "discard_changes"; draft: RecipeDraft }


export function editorReducer(state: EditorState, action: Action): EditorState {
    const d = state.draft;
    const withDraft = (draft: RecipeDraft): EditorState => ({ ...state, draft })


    switch (action.type) {
        case "set_field":
            return withDraft({ ...d, [action.field]: action.value })
        case "set_tags":
            return withDraft({ ...d, tags: action.tags })

        case "add_line":
            return withDraft({
                ...d,
                [action.list]: [...d[action.list], { id: action.id, text: "" }]
            })
        case "edit_line":
            return withDraft({
                ...d,
                [action.list]: d[action.list].map((l) => (l.id === action.id ? { ...l, text: action.text } : l))
            })
        case "remove_line":
            return withDraft({
                ...d,
                [action.list]: d[action.list].filter((l) => l.id !== action.id)
            })


        case "add_group":
            return withDraft({
                ...d,
                ingredients: [...d.ingredients, { id: action.id, name: action.name, items: [{ id: action.itemId, item: "", amount: "", unit: "" }] }]
            })

        case "edit_group":
            return withDraft({
                ...d,
                ingredients: d.ingredients.map((g) =>
                    g.id === action.id ? { ...g, name: action.value } : g
                )
            })

        case "remove_group":
            return withDraft({
                ...d,
                ingredients: d.ingredients.filter((g) => g.id !== action.id)
            })

        case "add_item":
            return withDraft({
                ...d,
                ingredients: d.ingredients.map((g) =>
                    g.id === action.groupId ? { ...g, items: [...g.items, { id: action.id, item: "", amount: "", unit: "" }] } : g
                )
            })
        case "edit_item":
            return withDraft({
                ...d,
                ingredients: d.ingredients.map((g) =>
                    g.id !== action.groupId ? g : {
                        ...g,
                        items: g.items.map((i) => i.id === action.itemId ? { ...i, [action.field]: action.value } : i)
                    }
                )
            })
        case "remove_item":
            return withDraft({
                ...d,
                ingredients: d.ingredients.map((g) =>
                    g.id === action.groupId ? { ...g, items: g.items.filter((i) => i.id !== action.itemId) } : g
                )
            })

        case "extract_started":
            return { ...state, status: "extracting", error: null };
        case "extract_succeeded":
            return { ...state, status: "idle", draft: action.draft, flags: action.flags, accepted: [] };
        case "extract_failed":
            return { ...state, status: "failed", error: action.error };

        case "accept":
            return state.accepted.includes(action.section)
                ? state
                : { ...state, accepted: [...state.accepted, action.section] };

        case "clear":
            return initialState();
        case "discard_changes":
            return initialState(action.draft);
    }
}

// Selectors
export const needsReview = (s: EditorState, sec: Section) =>
    s.accepted.includes(sec) ? undefined : s.flags[sec];


export const unresolved = (s: EditorState) =>
    (Object.keys(s.flags) as Section[]).filter((sec) => !s.accepted.includes(sec));

export const flagged = (flag: Flag | undefined, field: string) => flag?.fields?.includes(field) ?? false;
