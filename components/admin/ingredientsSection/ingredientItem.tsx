import { memo, type ChangeEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useEditorDispatch } from "@/components/admin/recipeEditor";
import { flagged, type Flag } from "@/lib/recipes/editor-reducer";
import type { DraftItem } from "@/lib/recipes/draft";

type Field = "item" | "amount" | "unit";
type IngredientItemProps = {
    groupId: string;
    item: DraftItem;
    disableRemoveItem?: boolean;
    flag?: Flag;
};

const FLAGGED = "border-amber-500 bg-amber-100";

export const IngredientItem = memo(function IngredientItem({ groupId, item, flag, disableRemoveItem }: IngredientItemProps) {
    const dispatch = useEditorDispatch();
    const name = item.item || "ny ingrediens"


    const onEdit = (field: Field) => (e: ChangeEvent<HTMLInputElement>) => {
        dispatch({ type: "edit_item", groupId, itemId: item.id, field, value: e.target.value });
    }

    const bad = (field: Field) => flagged(flag, `${item.id}.${field}`);

    return (
        <div className="grid grid-cols-[1fr_1fr_auto] items-center gap-2 sm:grid-cols-[5rem_5rem_1fr_auto]">
            <Input
                className={cn("h-11", bad("amount") && FLAGGED)}
                aria-label={`Mängd, ${name}`}
                placeholder="Mängd"
                value={item.amount}
                onChange={onEdit("amount")}
            />
            <Input
                className={cn("h-11", bad("unit") && FLAGGED)}
                aria-label={`Enhet, ${name}`}
                placeholder="Enhet"
                value={item.unit}
                onChange={onEdit("unit")}
            />
            <Input
                className={cn("order-first col-span-3 h-11 sm:order-0 sm:col-span-1", bad("item") && FLAGGED)}
                aria-label={`Ingrediens ${name}`}
                placeholder="Ingrediens"
                value={item.item}
                onChange={onEdit("item")}
            />
            <Button
                type="button"
                variant="ghost"
                className="h-11 cursor-pointer text-primary"
                aria-label={`Ta bort ${name}`}
                onClick={() => dispatch({ type: "remove_item", groupId, itemId: item.id })}
                disabled={disableRemoveItem}
            >
                Ta bort
            </Button>
        </div>
    )
});