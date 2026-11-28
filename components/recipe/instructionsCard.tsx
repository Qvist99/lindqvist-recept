import { Card } from "@/components/ui/card";
import type { Instructions } from "@/lib/types";

interface InstructionsCardProps {
    instructions: Instructions;
}


export const InstructionsCard = ({ instructions }: InstructionsCardProps) => {
    return (
        <Card className="p-4">
            <p className="text-muted-foreground font-semibold">Instruktioner</p>
            <ol className="list-decimal list-inside font-serif text-base marker:text-primary">
                {instructions.map((desc, index) => (
                    <li key={index} className="mb-2.5">{desc}</li>
                ))}
            </ol>
        </Card>
    );
};