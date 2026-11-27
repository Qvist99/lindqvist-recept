import { RecipeTag, Recipe } from '@/lib/types';
import { EditorState } from '@/lib/recipes/editor-reducer';
import { recipeInsertSchema } from '@/lib/recipes/schema';


export type Section = "basics" | "breadcrumbs" | "ingredients" | "instructions" | "note";

export type DraftItem = { id: string, item: string, amount: string, unit: string };
export type DraftGroup = { id: string, name: string, items: DraftItem[] };
export type DraftLine = { id: string, text: string };

export type RecipeDraft = {
    title: string;
    description: string;
    tags: RecipeTag[];
    time: string;
    amount: string;
    ingredients: DraftGroup[];
    instructions: DraftLine[];
    note: string;
}


export const newId = () => crypto.randomUUID();

export const emptyDraft = (): RecipeDraft => ({
    title: "",
    description: "",
    tags: [],
    time: "",
    amount: "",
    ingredients: [{ id: "initial_group", name: "", items: [{ id: "initial_item", item: "", amount: "", unit: "" }] }],
    instructions: [{ id: "initial_instruction", text: "" }],
    note: ""
});


const blank = (s: string) => s.trim() === "";

export function isDraftEmpty(d: RecipeDraft) {
    return blank(d.title) && blank(d.description) && d.tags.length === 0
        && blank(d.time) && blank(d.amount)
        && d.ingredients.every(g => blank(g.name) && g.items.every(i => blank(i.item) && blank(i.amount) && blank(i.unit)))
        && d.instructions.every(s => blank(s.text))
        && blank(d.note);
}

export function draftFromExtraction(ai: any /* ExtractionResult */): /* RecipeDraft */ any { /* add ids */ }

export function toRecipeInsert(d: RecipeDraft): Omit<Recipe, "id"> {
    const t = (s: string) => s.trim();
    return {
        name: t(d.title),
        description: t(d.description) || null,
        tags: d.tags,
        ingredients: d.ingredients
            .map((g) => ({
                group: t(g.name),
                items: g.items
                    .filter((i) => !blank(i.item))
                    .map((i) => ({ item: t(i.item), amount: t(i.amount), unit: t(i.unit) })),
            }))
            .filter((g) => g.items.length > 0),
        instructions: d.instructions.map((s) => t(s.text)).filter(Boolean),
        note: t(d.note) || null,
        breadcrumb:
            t(d.time) || t(d.amount)
                ? { time: t(d.time) || null, amount: t(d.amount) || null }
                : null,
    };
}

export function canPublish(s: EditorState) {
    const valid = recipeInsertSchema.safeParse(toRecipeInsert(s.draft)).success;
    const unresolved = Object.keys(s.flags).filter(k => !s.accepted.includes(k as Section));
    return valid && unresolved.length === 0;
}