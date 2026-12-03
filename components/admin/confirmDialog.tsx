import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogClose,
} from "@/components/ui/dialog"

import { Button } from "@/components/ui/button"


interface ConfirmDialogProps {
    trigger: React.ReactElement;
    title: string;
    description: string;
    onConfirm: () => void;
}

export const ConfirmDialog = ({ trigger, title, description, onConfirm }: ConfirmDialogProps) => {
    return (
        <Dialog>
            <DialogTrigger render={trigger} />
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{title}</DialogTitle>
                    <DialogDescription>{description}</DialogDescription>
                </DialogHeader>
                <div className="flex justify-end gap-2">
                    <Button className="cursor-pointer" onClick={onConfirm}>Bekräfta</Button>
                    <DialogClose render={
                        <Button className="cursor-pointer" variant="secondary" onClick={() => { }}
                        >
                            Avbryt
                        </Button>}
                    />
                </div>

            </DialogContent>
        </Dialog>
    );
}

