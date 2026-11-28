import { DraftLine, newId } from '@/lib/recipes/draft';
import { Flag } from "@/lib/recipes/editor-reducer"
import { useEditorDispatch } from "@/components/admin/recipeEditor";
import { SectionCard } from "@/components/admin/sectionCard";
import { useState } from "react";
import { TextAreaLabelGroup } from "@/components/admin/textAreaLabelGroup";
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface InstructionsSectionProps {
    instructions: DraftLine[];
    flag?: Flag
}

const FLAGGED = "border-amber-500 bg-amber-100";


export const InstructionsSection = ({ instructions, flag }: InstructionsSectionProps) => {
    const dispatch = useEditorDispatch();
    const firstEmptyId = instructions.find(instruction => !instruction.text)?.id;
    const [editingId, setEditingId] = useState<string | null>(firstEmptyId || null);

    function handleAddLine() {
        const id = newId();
        dispatch({ type: "add_line", list: "instructions", id });
        setEditingId(id);
    }

    return (
        <SectionCard
            title="Instruktioner"
            flag={flag}
            onAccept={() => dispatch({ type: "accept", section: "instructions" })}
        >

            <ol className="flex flex-col gap-2">
                {instructions.map((instruction, index) => (
                    <li key={instruction.id}>
                        <div className={cn("flex justify-between items-center", flag?.fields?.includes(instruction.id) && FLAGGED)}>

                            {/* Edit mode  */}
                            {editingId === instruction.id ? (
                                <div className="flex flex-col gap-2 w-full">
                                    <TextAreaLabelGroup
                                        id={`instruction-${instruction.id}`}
                                        label={`Steg ${index + 1}`}
                                        value={instruction.text}
                                        onChange={(e) => dispatch({ type: "edit_line", list: "instructions", id: instruction.id, text: e.target.value })}
                                    />
                                    <div className="mt-2">
                                        <Button type="button" onClick={() => setEditingId(null)} disabled={!instruction.text.trim()}>Spara</Button>
                                        <Button type="button" variant="ghost" className="text-primary" disabled={instructions.length <= 1}
                                            onClick={() => dispatch({ type: "remove_line", list: "instructions", id: instruction.id })}>
                                            Ta bort
                                        </Button>
                                    </div>
                                </div>
                            ) : (
                                /* Display mode */
                                <>
                                    <span> <span className="text-primary font-semibold mr-2">{index + 1}.</span> {instruction.text || "Instruktion saknas"}</span>
                                    <Button className="text-primary" type="button" variant="ghost" aria-label={`Redigera steg ${index + 1}`}
                                        onClick={() => setEditingId(instruction.id)}>
                                        Redigera
                                    </Button>
                                </>
                            )}
                        </div>
                    </li>
                ))}
            </ol>

            <Button type="button" onClick={handleAddLine}>
                + Lägg till steg
            </Button>

        </SectionCard>
    )
}