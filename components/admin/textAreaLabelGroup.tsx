
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import { useId } from "react"

// Improve the prop types in future cba at the moment (will never return probably xdd) 
interface TextAreaLabelGroupProps {
    value: string;
    onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
    label: string;
    maxLength?: number | undefined;
    showCharacterCount?: boolean;
    flagged?: boolean;
    disabled?: boolean;
    className?: string;
    textAreaClassName?: string;
}

const FLAGGED = "border-amber-500 bg-amber-100";


export const TextAreaLabelGroup = ({ value, onChange, label, maxLength = undefined, showCharacterCount = false, flagged, disabled, className, textAreaClassName }: TextAreaLabelGroupProps) => {
    const id = useId();
    return (
        <div className={cn("flex flex-col gap-2", className)}>
            <div className="flex justify-between">
                <Label htmlFor={id} className="text-muted-foreground">{label}</Label>
                {showCharacterCount && <p className="text-sm text-muted-foreground">{value.length}/{maxLength}</p>}
            </div>
            <Textarea
                id={id}
                maxLength={maxLength}
                value={value}
                onChange={onChange}
                className={cn(flagged && FLAGGED, textAreaClassName)}
                disabled={disabled}
            />
        </div>
    )
};
