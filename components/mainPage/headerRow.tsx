import { ReactNode } from "react";

interface HeaderProps {
    title: string;
    itemCount?: ReactNode
}

interface HeaderRowProps extends HeaderProps {
    ref?: React.Ref<HTMLDivElement>;
}

export const HeaderRow = ({ title, itemCount, ref }: HeaderRowProps) => {
    return (
        <header className="scroll-m-20 flex justify-between items-center" ref={ref}>
            <h1 className="text-2xl sm:text-3xl">{title}</h1>
            {itemCount !== undefined && (
                <p className="text-muted-foreground text-md sm:text-lg font-sans">
                    {itemCount} recept
                </p>
            )}
        </header>
    )
}