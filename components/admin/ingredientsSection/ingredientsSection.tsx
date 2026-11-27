import { SectionCard } from "@/components/admin/sectionCard"
import type { Flag } from "@/lib/recipes/editor-reducer";
import { newId, type DraftGroup } from "@/lib/recipes/draft"
import { useEditorDispatch } from "@/components/admin/recipeEditor"
import { useState, useEffect } from "react"
import { IngredientGroup } from "@/components/admin/ingredientsSection/ingredientGroup"
import { Accordion } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button";

interface IngredientsSectionProps {
    groups: DraftGroup[];
    flag?: Flag;
}


export const IngredientsSection = ({ groups, flag }: IngredientsSectionProps) => {
    const dispatch = useEditorDispatch();

    const [openIds, setOpenIds] = useState<string[]>(() =>
        groups.length === 1 ? [groups[0].id] : []
    )

    // When the ai extraction flags something open the groups that contains the flagged rows
    useEffect(() => {
        if (!flag?.fields) return;
        const ids = groups
            .filter((g) => g.items.some((i) => flag.fields!.some((f) => f.startsWith(`${i.id}.`))))
            .map((g) => g.id);
        setOpenIds((prev) => [...new Set([...prev, ...ids])]);
    }, [flag])

    function handleAddGroup() {
        const id = newId();
        dispatch({ type: "add_group", id: id, name: "Namnlös Grupp", itemId: newId() });

        setOpenIds((prev) => [...prev, id]);
    }

    return (
        <SectionCard
            title="Ingredienser"
            flag={flag}
            onAccept={() => dispatch({ type: "accept", section: "ingredients" })}
        >
            <Accordion multiple value={openIds} onValueChange={setOpenIds} className="flex flex-col gap-3" >
                {groups.map((group) => (
                    <IngredientGroup key={group.id} group={group} flag={flag} disableRemoveGroup={groups.length <= 1} />
                ))}
            </Accordion>


            <Button
                type="button"
                variant="outline"
                className="h-11 cursor-pointer self-start bg-card"
                onClick={handleAddGroup}
            >
                + Lägg till grupp
            </Button>

        </SectionCard>
    )
}

