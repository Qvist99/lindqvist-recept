import { RecipeTag, Recipe } from '@/lib/types';
import { EditorState } from '@/lib/recipes/editor-reducer';
import { recipeInsertSchema } from '@/lib/recipes/schema';
import { type ExtractionResult } from './extraction';

export type Section = "basics" | "breadcrumb" | "ingredients" | "instructions" | "note";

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

export function draftFromExtraction(res: ExtractionResult): { draft: RecipeDraft; flags: EditorState["flags"] } {
    const r = res.recipe;
    const ingredients = r.ingredients.map((g) => ({
        id: newId(), name: g.name,
        items: g.items.map((i) => ({ id: newId(), ...i })),
    }));
    const instructions = r.instructions.map((text) => ({ id: newId(), text }));

    // "ingredients.0.3.amount" -> "<item id>.amount", "instructions.2" -> "<step id>"
    const mapField = (f: string) => {
        const ing = f.match(/^ingredients\.(\d+)\.(\d+)\.(amount|unit|item)$/);
        if (ing) return `${ingredients[+ing[1]]?.items[+ing[2]]?.id}.${ing[3]}`;
        const step = f.match(/^instructions\.(\d+)$/);
        if (step) return instructions[+step[1]]?.id ?? f;
        return f; // "time" and "amount" stay as they are
    };

    const flags = Object.fromEntries(
        Object.entries(res.flags).map(([section, flag]) => [
            section, { message: flag.message, fields: flag.fields?.map(mapField) },
        ])
    );

    return {
        draft: {
            title: r.title, description: r.description, tags: r.tags as RecipeTag[], time: r.time, amount: r.amount,
            ingredients, instructions, note: r.note
        },
        flags,
    };
}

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


export function draftFromRecipe(r: Recipe): RecipeDraft {
    const ingredients = r.ingredients.map((g) => {
        return {
            id: newId(),
            name: g.group,
            items: g.items.map((i) => ({ id: newId(), item: i.item, amount: i.amount || "", unit: i.unit || "" })),
        };
    });
    return {
        title: r.name,
        description: r.description || "",
        tags: r.tags as RecipeTag[],
        time: r.breadcrumb?.time || "",
        amount: r.breadcrumb?.amount || "",
        ingredients: ingredients,
        instructions: r.instructions.map((text) => ({ id: newId(), text })),
        note: r.note || ""
    };
}


export function canPublish(s: EditorState) {
    const valid = recipeInsertSchema.safeParse(toRecipeInsert(s.draft)).success;
    const unresolved = Object.keys(s.flags).filter(k => !s.accepted.includes(k as Section));
    return valid && unresolved.length === 0;
}