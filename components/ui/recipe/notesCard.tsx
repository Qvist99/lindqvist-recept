import { Card } from "@/components/ui/card";
import { Notes } from "@/lib/types";

interface NotesCardProps {
    notes: Notes;
}

export const NotesCard = ({ notes }: NotesCardProps) => {
    return (
        <Card className="p-4 bg-[#F6EFE3]">
            <div className="space-y-2">
                <p className="font-semibold text-muted-foreground">Anteckningar</p>
                <ul>
                    {notes.map((note, index) => (
                        <li key={index} className="mb-2">{note}</li>
                    ))}
                </ul>
            </div>
        </Card>
    );
};
