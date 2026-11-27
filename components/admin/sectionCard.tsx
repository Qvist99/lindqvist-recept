import type { ReactNode } from "react";
import { useId } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Flag } from "@/lib/recipes/editor-reducer";


interface SectionCardProps {
    title: string;
    flag?: Flag; // warning from ai extraction
    onAccept?: () => void; // called when the user accepts a flagged section
    className?: string;
    children: ReactNode;
}



export const SectionCard = ({ children, title, flag, onAccept, className }: SectionCardProps) => {
    const titleId = useId();
    return (
        <Card
            role="region"
            aria-labelledby={titleId}
            className={cn("gap-4 p-5", flag && " border-amber-500", className)}
        >
            <div className="flex items-center justify-between gap-2">
                <h2 id={titleId} className="text-lg">
                    {title}
                </h2>
                {flag && (
                    <Badge
                        variant="outline"
                        className="border-amber-500 bg-amber-100 text-amber-900"
                    >
                        Behöver granskas
                    </Badge>
                )}
            </div>

            {flag && (
                <div className="flex flex-col gap-2 rounded-lg border border-amber-500 bg-amber-100 p-3 textm-sm text-amber-950">
                    <p>
                        <strong>Kontrollera: </strong> {flag.message}
                    </p>
                    <div>
                        <Button
                            type="button"
                            variant="outline"
                            className="h-11 cursor-pointer"
                            onClick={onAccept}
                        >
                            Godkänn som det är
                        </Button>
                        <span className="ml-2">eller rätta nedan och godkänn sedan</span>
                    </div>
                </div>
            )}

            <CardContent className="flex flex-col gap-4 p-0">
                {children}
            </CardContent>
        </Card>

    )
}
