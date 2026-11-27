import { SectionCard } from "@/components/admin/sectionCard"
import { useEditorDispatch } from "@/components/admin/recipeEditor"
import { RecipeDraft } from "@/lib/recipes/draft"
import type { Flag } from "@/lib/recipes/editor-reducer";
import { flagged } from "@/lib/recipes/editor-reducer"
import { InputLabelGroup } from "@/components/admin/inputLabelGroup"

interface BreadcrumbsSectionProps {
    draft: RecipeDraft;
    flag?: Flag;
}


export const BreadcrumbSection = ({ draft, flag }: BreadcrumbsSectionProps) => {
    const dispatch = useEditorDispatch();
    return (
        <SectionCard
            title="Tid och mängd"
            flag={flag}
            onAccept={() => dispatch({ type: "accept", section: "breadcrumbs" })}
        >
            <div className="flex grow gap-2">
                <InputLabelGroup
                    id="time"
                    value={draft.time}
                    onChange={(e) => dispatch({ type: "set_field", field: "time", value: e.target.value })}
                    label="Tid"
                    flagged={flagged(flag, "time")}
                />
                <InputLabelGroup
                    id="amount"
                    value={draft.amount}
                    onChange={(e) => dispatch({ type: "set_field", field: "amount", value: e.target.value })}
                    label="Mängd"
                    flagged={flagged(flag, "amount")}
                />
            </div>

        </SectionCard>
    );
};
