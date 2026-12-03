import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/admin/confirmDialog";

interface EditBarProps {
    valid: boolean;
    publishing: boolean;
    error: string | null;
    onEdit: () => void;
    onReset: () => void;
    onDelete: () => void;
}


export const EditBar = ({ valid, publishing, error, onEdit, onReset, onDelete }: EditBarProps) => {
    const canEdit = valid && !publishing;

    let status: string | null = valid ? "Alla obligatoriska fält är ifyllda" : "Obligatoriska fält saknar värde";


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

            <div className="flex justify-between items-center">
                <div className="flex gap-2">
                    <Button type="button" className="h-11 cursor-pointer" disabled={!canEdit} onClick={onEdit}>
                        {publishing ? "Editerar…" : "Editera"}
                    </Button>
                    <Button
                        type="button"
                        variant="outline"
                        className="h-11 cursor-pointer"
                        disabled={publishing}
                        onClick={onReset}
                    >
                        Återställ
                    </Button>
                </div>
                <ConfirmDialog
                    trigger={
                        <Button
                            type="button"
                            variant="destructive"
                            className="h-11 cursor-pointer"
                            disabled={publishing}
                        >
                            Ta bort
                        </Button>
                    }
                    title="Bekräfta borttagning"
                    description="Är du säker på att du vill ta bort detta recept? Denna åtgärd går inte att ångra."
                    onConfirm={onDelete}
                />
            </div>
        </Card>
    );
}