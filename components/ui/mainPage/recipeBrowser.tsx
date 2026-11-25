"use client";
import { HeaderRow } from "@/components/ui/mainPage/headerRow";
import { SearchBar } from "@/components/ui/mainPage/searchBar"
import { RecipeFilters } from "@/components/ui/mainPage/recipeFilters"
import { Suspense, useRef, useState } from "react";
import { RecipeItem, RecipeTag } from "@/lib/types";
import { useFilteredRecipes } from "@/lib/hooks/user-filtered-recipes";
import { RecipeList } from "@/components/ui/mainPage/recipeList";

interface RecipeBrowserProps {
    recipes: Promise<RecipeItem[]>
}


export const RecipeBrowser = ({ recipes }: RecipeBrowserProps) => {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedFilters, setSelectedFilters] = useState<RecipeTag[]>([]);
    const topPageRef = useRef<HTMLDivElement>(null);

    function handleFilterChange(types: RecipeTag[]) {
        setSelectedFilters(types);
    }

    return (
        <>
            <HeaderRow ref={topPageRef} title="Recept 001200515" itemCount={
                <Suspense fallback={<span>...</span>}>
                    <RecipeCount promise={recipes} query={searchQuery} filters={selectedFilters} />
                </Suspense>
            }
            />
            <SearchBar onSearch={(query) => setSearchQuery(query)} />
            <RecipeFilters onChange={handleFilterChange} selectedFilters={selectedFilters} />

            <Suspense fallback={<span>Loading recipes...</span>}>
                <RecipeList
                    promise={recipes}
                    query={searchQuery}
                    filters={selectedFilters}
                    topPageRef={topPageRef}
                />
            </Suspense>
        </>
    );
}


function RecipeCount(props: { promise: Promise<RecipeItem[]>; query: string; filters: RecipeTag[] }) {
    const filtered = useFilteredRecipes(props.promise, props.query, props.filters);
    return <>{filtered.length}</>;
}