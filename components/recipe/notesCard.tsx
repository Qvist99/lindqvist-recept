import { Card } from "@/components/ui/card";

interface NotesCardProps {
    note: string;
}

export const NotesCard = ({ note }: NotesCardProps) => {
    return (
        <Card className="p-4 bg-[#F6EFE3]">
            <div className="space-y-2">
                <p className="font-semibold text-muted-foreground">Anteckningar</p>
                <ul>
                    <li className="mb-2">{note}</li>
                </ul>
            </div>
        </Card>
    );
};
