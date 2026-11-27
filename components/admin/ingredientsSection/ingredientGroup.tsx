"use client"
import type { Flag } from "@/lib/recipes/editor-reducer";
import { memo } from "react"
import { IngredientItem } from "@/components/admin/ingredientsSection/ingredientItem"
import { AccordionItem, AccordionContent, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { InputLabelGroup } from "@/components/admin/inputLabelGroup";
import { useEditorDispatch } from "@/components/admin/recipeEditor"
import { newId, type DraftGroup } from "@/lib/recipes/draft";

interface IngredientGroupProps {
    group: DraftGroup;
    disableRemoveGroup?: boolean;
    flag?: Flag;
}


export const IngredientGroup = memo(function IngredientGroup({ group, flag, disableRemoveGroup }: IngredientGroupProps) {
    const dispatch = useEditorDispatch();
    return (
        <AccordionItem value={group.id} className="rounded-lg border bg-card px-3 last:border-b">
            <AccordionTrigger className="hover:no-underline flex items-center">
                <span className="flex flex-1 items-center gap-2 text-left">
                    <span className="font-semibold">{group.name || "Namnlös grupp"}</span>
                    <span className="text-sm font-normal text-muted-foreground">
                        · {group.items.length} ingredienser
                    </span>

                    {/* pushed to the right, next to the chevron */}
                    <span className="ml-auto pr-2 text-sm font-semibold text-primary">
                        <span className="group-aria-expanded/accordion-trigger:hidden">Redigera</span>
                        <span className="hidden group-aria-expanded/accordion-trigger:inline">Klar</span>
                    </span>
                </span>
            </AccordionTrigger>
            <AccordionContent className="flex flex-col gap-3 p-1">
                <InputLabelGroup
                    id={`group-name-${group.id}`}
                    label="Gruppnamn"
                    value={group.name}
                    onChange={(e) => dispatch({ type: "edit_group", id: group.id, value: e.target.value })}
                />

                {group.items.map((item) => (
                    <IngredientItem key={item.id} groupId={group.id} item={item} flag={flag} disableRemoveItem={group.items.length <= 1} />
                ))}

                <div className="flex flex-wrap justify-between gap-2">
                    <Button
                        type="button"
                        variant="outline"
                        className="h-11 cursor-pointer bg-card"
                        onClick={() => dispatch({ type: "add_item", groupId: group.id, id: newId() })}
                    >
                        + Lägg till ingrediens
                    </Button>
                    <Button
                        type="button"
                        variant="ghost"
                        className="h-11 cursor-pointer text-primary"
                        onClick={() => dispatch({ type: "remove_group", id: group.id })}
                        disabled={disableRemoveGroup}
                    >
                        Ta bort grupp
                    </Button>

                </div>
            </AccordionContent>
        </AccordionItem>
    )

})


