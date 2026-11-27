import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

interface InputLabelGroupProps {
    id: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    label: string;
    flagged?: boolean;
}

const FLAGGED = "border-amber-500 bg-amber-100";


export const InputLabelGroup = ({ id, value, onChange, label, flagged }: InputLabelGroupProps) => {
    return (
        <div className="flex flex-col gap-2 w-full">
            <Label htmlFor={id} className="text-muted-foreground">{label}</Label>
            <Input
                id={id}
                value={value}
                onChange={onChange}
                className={cn(flagged && FLAGGED)}
            />
        </div>
    )
};