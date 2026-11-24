"use client";
import { HeaderRow } from "@/components/ui/mainPage/headerRow";
import { SearchBar } from "@/components/ui/mainPage/searchBar"
import { RecipeFilters } from "@/components/ui/mainPage/recipeFilters"
import { Suspense, use, useMemo, useState } from "react";
import { RecipeItem, RecipeTag } from "@/lib/types";
import { RecipeCard } from "./recipeCard";


interface RecipeBrowserProps {
    recipes: Promise<RecipeItem[]>
}


export const RecipeBrowser = ({ recipes }: RecipeBrowserProps) => {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedFilters, setSelectedFilters] = useState<RecipeTag[]>([]);

    function handleFilterChange(types: RecipeTag[]) {
        setSelectedFilters(types);
    }

    return (
        <>
            <HeaderRow title="Recept 001200515" itemCount={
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
                />
            </Suspense>
        </>
    );
}


function useFilteredRecipes(promise: Promise<RecipeItem[]>, query: string, filters: RecipeTag[]) {
    const recipes = use(promise);
    return useMemo(() => {
        const q = query.trim().toLowerCase();
        return recipes.filter((r) => {
            const matchesQuery = !q || r.name.toLowerCase().includes(q); //recipe name search
            const matchesFilters = filters.every((filter) => r.tags.includes(filter));// recipe tag search, no match if all filter tags are not matched
            return matchesQuery && matchesFilters;
        }).slice(0, 9);
    }, [recipes, query, filters]);
}

function RecipeCount(props: { promise: Promise<RecipeItem[]>; query: string; filters: RecipeTag[] }) {
    const filtered = useFilteredRecipes(props.promise, props.query, props.filters);
    return <>{filtered.length}</>;
}

function RecipeList(props: { promise: Promise<RecipeItem[]>; query: string; filters: RecipeTag[] }) {
    const filtered = useFilteredRecipes(props.promise, props.query, props.filters);
    return (
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((r) => <RecipeCard key={r.id} recipe={r} />)}
        </div>
    )
}