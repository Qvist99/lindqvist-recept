"use client";
import { useActionState } from "react";
import { login } from "./actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
    const [state, formAction, pending] = useActionState(login, null);
    return (
        <div className="flex justify-center items-center min-h-screen">
            <Card className="w-80 p-6">
                <div className="space-y-2">
                    <h1 className="text-2xl font-semibold">Admin login</h1>
                    <p className="text-muted-foreground">Korv med bröd är egentligen en macka</p>
                </div>

                <form action={formAction} className="flex flex-col gap-2">
                    <Field>
                        <FieldLabel className="text-muted-foreground" htmlFor="email">Email</FieldLabel>
                        <Input className="h-11" id="email" name="email" type="email" autoComplete="email" defaultValue={state?.email} required />
                    </Field>
                    <Field>
                        <FieldLabel className="text-muted-foreground" htmlFor="password">Password</FieldLabel>
                        <Input className="h-11" id="password" name="password" type="password" autoComplete="current-password" required />
                        <div className="min-h-5" aria-live="polite">
                            {state?.error && <FieldError>{state.error}</FieldError>}
                        </div>
                    </Field>
                    <Button type="submit" disabled={pending} className="w-full h-11">
                        {pending ? 'Loggar in…' : 'Logga in'}
                    </Button>
                </form>

                <div className="mt-2 flex justify-center">
                    <Link href="/" className="flex items-center text-primary">
                        <ChevronLeft className="mr-2 h-4 w-4" />
                        Tillbaka till recept
                    </Link>
                </div>
            </Card>
        </div>
    );
};

