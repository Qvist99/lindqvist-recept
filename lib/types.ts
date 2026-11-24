export const RECIPE_TAGS = [
    { value: "frukost", label: "Frukost" },
    { value: "lunch", label: "Lunch" },
    { value: "middag", label: "Middag" },
    { value: "dessert", label: "Dessert" },
    { value: "soppa", label: "Soppa" },
    { value: "brod", label: "Bröd" },
    { value: "bakverk", label: "Bakverk" },
    { value: "drycker", label: "Drycker" },
    { value: "snack", label: "Snack" },
] as const;

export type ingredient = {
    group: string;
    items: {
        item: string;
        amount: string;
        unit: string;
    }[];
}

export type breadcrumb = {
    time: string | null;
    ammount: string | null;
}

