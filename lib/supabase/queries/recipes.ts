"use server"

import { createClient } from "@/lib/supabase/server"

export async function getRecipes() {
    const supabase = await createClient();

    return supabase
        .from("recipes")
        .select("id, name, description, breadcrumbs, tags");
}


export async function getRecipeById(id: string) {
    const supabase = await createClient();

    return supabase
        .from("recipes")
        .select("*")
        .eq("id", id)
        .single();
}