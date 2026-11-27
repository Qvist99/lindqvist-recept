"use server"

import { createClient } from "@/lib/supabase/server"
import { Recipe } from "@/lib/types"

export async function getRecipes() {
    const supabase = await createClient();

    return supabase
        .from("recipes")
        .select("id, name, description, breadcrumb, tags");
}


export async function getRecipeById(id: string) {
    const supabase = await createClient();

    return supabase
        .from("recipes")
        .select("*")
        .eq("id", id)
        .single();
}


export async function insertRecipe(recipe: Omit<Recipe, "id">) {
    const supabase = await createClient();

    const user = await supabase.auth.getUser();
    if (!user.data?.user) {
        throw new Error("User not authenticated");
    }

    return supabase
        .from("recipes")
        .insert(recipe)
        .select("id")
        .single();
}