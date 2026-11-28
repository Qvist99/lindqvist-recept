import { SectionCard } from "@/components/admin/sectionCard"
import { useEditorDispatch } from "@/components/admin/recipeEditor"
import { Fragment } from "react"
import { RecipeDraft } from "@/lib/recipes/draft"
import { Label } from "@/components/ui/label"
import { InputLabelGroup } from "@/components/admin/inputLabelGroup"
import { TextAreaLabelGroup } from "@/components/admin/textAreaLabelGroup"
import {
    Combobox,
    ComboboxEmpty,
    ComboboxContent,
    ComboboxList,
    ComboboxItem,
    ComboboxChips,
    ComboboxChip,
    useComboboxAnchor,
    ComboboxValue,
    ComboboxChipsInput
} from "@/components/ui/combobox"
import { RECIPE_TAGS } from "@/lib/types"
import { Flag } from "@/lib/recipes/editor-reducer"

interface BasicsSectionProps {
    draft: RecipeDraft;
    flag?: Flag;
}

export const BasicsSection = ({ draft, flag }: BasicsSectionProps) => {
    const dispatch = useEditorDispatch();
    const recipeTags = RECIPE_TAGS.map(tag => tag.label);

    const selectedLabels = draft.tags.map((v) => RECIPE_TAGS.find((t) => t.value === v)?.label ?? v);

    function handleTagChange(labels: string[]) {
        const values = RECIPE_TAGS.filter((t) => labels.includes(t.label)).map((t) => t.value);

        dispatch({ type: "set_tags", tags: values });
    }

    return (
        <SectionCard
            title="Grundläggande"
            flag={flag}
            onAccept={() => dispatch({ type: "accept", section: "basics" })}

        >
            <InputLabelGroup
                id="title"
                value={draft.title}
                onChange={(e) => dispatch({ type: "set_field", field: "title", value: e.target.value })}
                label="Titel"
            />

            <TextAreaLabelGroup
                id="description"
                value={draft.description}
                onChange={(e) => dispatch({ type: "set_field", field: "description", value: e.target.value })}
                label="Beskrivning"
                maxLength={140}
                showCharacterCount={true}
            />

            <ComboboxGroup
                id="tags"
                items={recipeTags}
                value={selectedLabels}
                onChange={handleTagChange}
                label="Taggar"
            />
        </SectionCard>
    )

}

interface ComboboxGroupProps {
    id: string;
    items: string[];
    value: string[];
    onChange: (values: string[]) => void;
    label: string;
}

const ComboboxGroup = ({ id, value, onChange, items, label }: ComboboxGroupProps) => {
    const anchor = useComboboxAnchor();

    return (
        <div className="flex flex-col gap-2">
            <Label htmlFor={id} className="text-muted-foreground">{label}</Label>

            <Combobox
                multiple
                autoHighlight
                items={items}
                onValueChange={onChange}
                value={value}
                id={id}
            >
                <ComboboxChips ref={anchor} className="h-11">
                    <ComboboxValue>
                        {(values) => (
                            <Fragment>
                                {values.map((value: string) => (
                                    <ComboboxChip key={value} className="bg-accent text-accent-foreground">{value}</ComboboxChip>
                                ))}
                                <ComboboxChipsInput id={id} />
                            </Fragment>
                        )}
                    </ComboboxValue>
                </ComboboxChips>
                <ComboboxContent anchor={anchor}>
                    <ComboboxEmpty>No items found.</ComboboxEmpty>
                    <ComboboxList>
                        {(item) => (
                            <ComboboxItem key={item} value={item} className="cursor-pointer">
                                {item}
                            </ComboboxItem>
                        )}
                    </ComboboxList>
                </ComboboxContent>
            </Combobox>
        </div>
    )
}

