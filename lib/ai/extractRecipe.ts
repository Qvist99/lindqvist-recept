import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { SECTIONS, TAG_VALUES, extractionSchema } from "@/lib/recipes/extraction";
import { Flag } from "@/lib/recipes/editor-reducer";

type Section = (typeof SECTIONS)[number];

const SECTION_ALIASES: Record<string, Section> = {
    basics: "basics", title: "basics", description: "basics", tags: "basics",
    breadcrumb: "breadcrumb", breadcrumbs: "breadcrumb", time: "breadcrumb", amount: "breadcrumb",
    ingredients: "ingredients", ingredient: "ingredients",
    instructions: "instructions", instruction: "instructions", steps: "instructions", step: "instructions",
    note: "note", notes: "note",
};

function toSection(raw: string): Section | null {
    const head = raw.trim().toLowerCase().split(/[.\[]/)[0]; // "ingredients.0.amount" -> "ingredients"
    return SECTION_ALIASES[head] ?? null;
}

const client = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY
})

const MODEL = "claude-haiku-5-5"
/* Prompt can be improved alot but good enough for now */
const SYSTEM_PROMPT = `
<INSTRUCTIONS>
You extract recipes from photos or pasted text into a fixed structure.
</INSTRUCTIONS>

<RULES>
- Always write the recipie in the swedish language. Convert any units if necessary, if unsure about the conversion add a flag for that section.
- If something is hard to read or ambiguous, still give your best reading, but add a flag for that section.
- "time": total time as writter, for example "1 timme 30 minuter".
- "amount": total amount as writter, for example "4 portioner".
- "description": should be a short sentence, at most 120 characters. Try not listing ingredients or amounts unless provided in the source recipe name
- "tags": Only values from the allowed list, at least one if any fits. 
- Ingredients group names SHOULD ALWAYS be invented if missing from the source recipe.
- Never invent ingredients, amounts or instructions. If something is missing, leave it empty.
- "note": tips or remarks from the source, or an empty string.
- Flag "fields" use positions: "time", "amount", "ingredients.<group>.<item>.<amount|unit|item>" and "instructions.<step>", all counted from 0.
- Both instructions and ingredients flags should be summarized in one message with all its fields included.
- The flag message should clearly describe the issue and nothing more.
- Instructions may be flagged for super obvious language errors but never rewritten by the extractor.
- "time" and "amount" are part of the "breadcrumb" section. If unsure about these, add a flag for "breadcrumb" and add "time" or "amount" to the "fields" array accordingly.
</RULES>

<EXAMPLE>
- Example of a flagged ingredient:
{
  "section": "ingredients",
  "message": "No amount specified for ingredient 'socker'.",
  "fields": ["ingredients.0.0.amount"]
}

- Another example of a flagged ingredient:
{
  "section": "ingredients",
  "message": "Cant determine if ingredient is correct",
  "fields": ["ingredients.1.2.item"]
}
</EXAMPLE>

<VERIFY>
- Before finish, verify that all required fields are filled and any ambiguous sections are flagged.
- Make sure that the flag fields follow the structure defined in the rules, specifying the correct section and field names.
</VERIFY>

`

const RECIPE_TOOL = {
    name: "save_recipe",
    description: "Save the extracted recipe and any parts that were unclear.",
    input_schema: {
        type: "object" as const,
        properties: {
            title: { type: "string" },
            description: { type: "string" },
            tags: { type: "array", items: { type: "string", enum: TAG_VALUES } },
            time: { type: "string" },
            amount: { type: "string" },
            ingredients: {
                type: "array",
                items: {
                    type: "object",
                    properties: {
                        name: { type: "string" },
                        items: {
                            type: "array",
                            items: {
                                type: "object",
                                properties: { item: { type: "string" }, amount: { type: "string" }, unit: { type: "string" } },
                                required: ["item", "amount", "unit"],
                            },
                        },
                    },
                    required: ["name", "items"],
                },
            },
            instructions: { type: "array", items: { type: "string" } },
            note: { type: "string" },
            flags: {
                type: "array",
                items: {
                    type: "object",
                    properties: {
                        section: { type: "string", enum: [...SECTIONS] },
                        message: { type: "string" },
                        fields: { type: "array", items: { type: "string" } },
                    },
                    required: ["section", "message"],
                },
            },
        },
        required: ["title", "description", "tags", "time", "amount", "ingredients", "instructions", "note", "flags"],
    },
};


type MediaType = "image/jpeg" | "image/png" | "image/webp" | "image/gif";
export type ExtractInput = { images: { mediaType: MediaType; base64: string }[]; text: string };



export async function extractRecipeWithAI({ images, text }: ExtractInput) {
    const message = await client.messages.create({
        model: MODEL,
        max_tokens: 4000,
        system: SYSTEM_PROMPT,
        tools: [RECIPE_TOOL],
        tool_choice: { type: "tool", name: RECIPE_TOOL.name }, // forces a structured answer
        messages: [
            {
                role: "user",
                content: [
                    // images first, then the text
                    ...images.map((img) => ({
                        type: "image" as const,
                        source: { type: "base64" as const, media_type: img.mediaType, data: img.base64 },
                    })),
                    { type: "text" as const, text: text.trim() || "Extract the recipe from the image(s)." },
                ],
            },
        ],
    });


    if (message.stop_reason === "max_tokens") throw new Error("Response was cut off");

    const block = message.content.find((b) => b.type === "tool_use");
    if (!block || block.type !== "tool_use") throw new Error("No tool call in the response");

    const parsed = extractionSchema.safeParse(block.input);

    if (!parsed.success) throw new Error(`Unexpected shape: ${parsed.error.message}`);

    const { flags: rawFlags, ...recipe } = parsed.data;

    const flags: Partial<Record<Section, Flag>> = {};

    for (const f of rawFlags) {
        const section = toSection(f.section) ?? "basics"; // an unplaceable warning is better shown than lost
        const key = f.section.trim().toLowerCase();
        const fields = f.fields?.length
            ? f.fields
            : key === "time" || key === "amount" ? [key] : undefined; // a bare "time" or "amount" names the field itself

        const existing = flags[section];
        flags[section] = existing
            ? { message: `${existing.message} ${f.message}`, fields: [...(existing.fields ?? []), ...(fields ?? [])] }
            : { message: f.message, fields };
    }

    return { recipe, flags };
}
