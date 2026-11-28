"use server";
import Anthropic from "@anthropic-ai/sdk";
import { extractRecipeWithAI } from "@/lib/ai/extractRecipe";
import { createClient } from "@/lib/supabase/server"

const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"] as const;
type AcceptedType = (typeof ACCEPTED_TYPES)[number];


const MAX_FILES = 6;
const MAX_FILE_BYTES = 5 * 1024 * 1024;
const MAX_TEXT_CHARS = 10_000;


const isAcceptedType = (t: string): t is AcceptedType =>
    (ACCEPTED_TYPES as readonly string[]).includes(t);

const fail = (error: string) => ({ ok: false as const, error });



export async function extractRecipe(form: FormData) {
    const supabase = await createClient();

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return fail("Användaren är inte autentiserad");

    const text = String(form.get("text") ?? "").slice(0, MAX_TEXT_CHARS);
    const files = form.getAll("images").filter((f): f is File => f instanceof File && f.size > 0);



    if (files.length === 0 && text.trim() === "") return fail("Lägg till en bild eller klistra in text.");
    if (files.length > MAX_FILES) return fail(`Max ${MAX_FILES} bilder åt gången.`);
    for (const f of files) {
        if (!isAcceptedType(f.type)) return fail("Bara JPEG, PNG, WebP och GIF stöds.");
        if (f.size > MAX_FILE_BYTES) return fail("En bild är för stor (max 5 MB).");
    }

    const images = await Promise.all(
        files.map(async (f) => ({
            mediaType: f.type as AcceptedType,
            base64: Buffer.from(await f.arrayBuffer()).toString("base64"),
        }))
    );


    try {
        const result = await extractRecipeWithAI({ images, text });
        return { ok: true as const, ...result };

    } catch (err) {
        if (err instanceof Anthropic.APIError) {
            console.error("extractRecipe API error", err.status, err.message);
            if (err.status === 429) return fail("För många anrop just nu. Vänta en stund och försök igen.");
        } else {
            console.error("extractRecipe failed", err);
        }
        return fail("Kunde inte läsa receptet. Försök igen, eller fyll i det för hand.");
    }
}


