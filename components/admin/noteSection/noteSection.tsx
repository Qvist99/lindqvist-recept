import { Flag } from "@/lib/recipes/editor-reducer"
import { useEditorDispatch } from "@/components/admin/recipeEditor";
import { SectionCard } from "@/components/admin/sectionCard";
import { TextAreaLabelGroup } from "@/components/admin/textAreaLabelGroup"

interface NotesSectionProps {
    note: string
    flag?: Flag
}

export const NoteSection = ({ note, flag }: NotesSectionProps) => {
    const dispatch = useEditorDispatch();

    return (
        <SectionCard title="Anteckningar" flag={flag} onAccept={() => dispatch({ type: "accept", section: "note" })} className="gap-0" >
            <TextAreaLabelGroup
                id="note"
                label=""
                value={note}
                onChange={(e) => dispatch({ type: "set_field", field: "note", value: e.target.value })}
            />
        </SectionCard>
    )
}
