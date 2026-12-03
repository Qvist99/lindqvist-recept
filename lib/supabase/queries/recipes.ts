"use server"

import { createClient } from "@/lib/supabase/server"
import { getAuthenticatedUser } from "@/lib/supabase/queries/auth"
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
    const { supabase } = await getAuthenticatedUser();

    return supabase
        .from("recipes")
        .insert(recipe)
        .select("id")
        .single();
}


export async function updateRecipe(id: string, recipe: Partial<Omit<Recipe, "id">>) {
    const { supabase } = await getAuthenticatedUser();

    return supabase
        .from("recipes")
        .update(recipe)
        .eq("id", id)
        .select("id")
        .single();
}


export async function deleteRecipe(id: string) {
    const { supabase } = await getAuthenticatedUser();

    return supabase
        .from("recipes")
        .delete()
        .eq("id", id);
}