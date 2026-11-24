"use client";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Button } from "@/components/ui/button";
import { RECIPE_TAGS, RecipeTag } from "@/lib/types";

interface RecipeFiltersProps {
    onChange: (selectedTypes: RecipeTag[]) => void;
    selectedFilters: RecipeTag[];
}

export const RecipeFilters = ({ onChange, selectedFilters }: RecipeFiltersProps) => {
    function handleToggle(value: string[]) {
        onChange(value as RecipeTag[]);
    }

    function handleAllClick() {
        onChange([]);
    }

    return (
        <div className="mt-4 flex gap-2 overflow-x-auto pb-3 scrollbar-thin [scrollbar-color:var(--border)_transparent]">
            {/* An all button that is only filled in when the selectedTypes array is empty */}
            <Button
                aria-pressed={selectedFilters.length === 0}
                className={`text-foreground bg-card border border-border p-4 cursor-pointer hover:bg-muted aria-pressed:bg-accent`}
                onClick={handleAllClick}
            >
                Alla
            </Button>

            <ToggleGroup multiple className="flex gap-2" onValueChange={handleToggle} value={selectedFilters}>
                {RECIPE_TAGS.map((tag) => (
                    <ToggleGroupItem key={tag.value} value={tag.value} className="bg-card border border-border p-4 cursor-pointer aria-pressed:bg-accent">
                        {tag.label}
                    </ToggleGroupItem>
                ))}
            </ToggleGroup>
        </div>
    );
};

