import { Breadcrumb } from "@/lib/types";

interface BreadCrumbsProps {
    breadcrumbs: Breadcrumb;
}

export const BreadCrumbs = ({ breadcrumbs }: BreadCrumbsProps) => {
    const amount = breadcrumbs?.amount;
    const time = breadcrumbs?.time;

    return (
        <div className="flex gap-2 items-center mt-auto">
            {time && <span className="text-sm text-muted-foreground">{time}</span>}
            {time && amount && <span className="text-sm text-muted-foreground">-</span>}
            {amount && <span className="text-sm text-muted-foreground">{amount} </span>}
        </div>
    );
}