"use client";
import { SearchBar } from "@/components/ui/mainPage/searchBar"
import { RecipeFilters } from "@/components/ui/mainPage/recipeFilters"
import { useState } from "react";

export const RecipeBrowser = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedFilters, setSelectedFilters] = useState<string[]>([]);

    function handleFilterChange(types: string[]) {
        setSelectedFilters(types);
    }

    return (
        <>
            <SearchBar onSearch={(query) => setSearchQuery(query)} />
            <RecipeFilters onChange={handleFilterChange} selectedFilters={selectedFilters} />
        </>
    );
}
