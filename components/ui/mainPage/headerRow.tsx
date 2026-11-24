import { ReactNode } from "react";

interface HeaderProps {
    title: string;
    itemCount?: ReactNode
}

export const HeaderRow = ({ title, itemCount }: HeaderProps) => {
    return (
        <header className="flex justify-between items-center">
            <h1 className="text-3xl">{title}</h1>
            {itemCount !== undefined && (
                <p className="text-muted-foreground text-lg font-sans">
                    {itemCount} recept
                </p>
            )}
        </header>
    )
}