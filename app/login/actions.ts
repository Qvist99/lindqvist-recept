"use server";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server"


export async function login(prevState: { error: string } | null, formData: FormData) {
    const supabase = await createClient();

    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
    })
    if (error) {
        console.log(error.message);
        return { error: 'Fel email eller lösenord', email }
    }
    redirect("/admin");
}