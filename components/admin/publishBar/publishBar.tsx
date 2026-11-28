import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface PublishBarProps {
    remaining: number;
    valid: boolean;
    publishing: boolean;
    error: string | null;
    onPublish: () => void;
    onDiscard: () => void;
}

export const PublishBar = ({ remaining, valid, publishing, error, onPublish, onDiscard }: PublishBarProps) => {
    const canPublish = remaining === 0 && valid && !publishing;

    let status: string | null = null;

    if (remaining > 0) {
        status = remaining === 1
            ? "1 sektion behöver granskas innan du kan publicera."
            : `${remaining} sektioner behöver granskas innan du kan publicera.`;
    } else if (!valid) {
        status = "Fyll i titel, minst en ingrediens och minst ett steg.";
    } else {
        status = "Klar att publicera.";
    }

    return (
        <Card className="gap-3 p-5">
            <p role="status" className="min-h-5 text-sm text-muted-foreground">
                {status}
            </p>

            {error && (
                <p role="alert" className="text-sm text-destructive">
                    {error}
                </p>
            )}

            <div className="flex flex-wrap gap-2">
                <Button type="button" className="h-11 cursor-pointer" disabled={!canPublish} onClick={onPublish}>
                    {publishing ? "Publicerar…" : "Publicera"}
                </Button>
                <Button
                    type="button"
                    variant="outline"
                    className="h-11 cursor-pointer"
                    disabled={publishing}
                    onClick={onDiscard}
                >
                    Rensa formuläret
                </Button>
            </div>
        </Card>
    );








}