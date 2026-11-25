
import { RefObject, useEffect, useState } from "react";
import { RecipeItem, RecipeTag } from "@/lib/types";
import { RecipeCard } from "@/components/ui/mainPage/recipeCard";
import { RecipePagination } from "@/components/ui/mainPage/recipePagination";
import { useFilteredRecipes } from "@/lib/hooks/user-filtered-recipes";
import Link from "next/link";

interface RecipeListProps {
    promise: Promise<RecipeItem[]>;
    query: string;
    filters: RecipeTag[];
    topPageRef: RefObject<HTMLDivElement | null>;

}


export const RecipeList = ({ promise, query, filters, topPageRef, }: RecipeListProps) => {
    const filtered = useFilteredRecipes(promise, query, filters);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 9;


    function handlePageChange(page: number) {
        setCurrentPage(page);
        topPageRef.current?.scrollIntoView({ behavior: "smooth" });
    }

    const paginated = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    useEffect(() => setCurrentPage(1), [query, filters]);

    return (
        <div className="pb-8 lg:pb-0">
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 lg:auto-rows-44 lg:min-h-140">
                {paginated.map((r) =>
                    <Link key={r.id} href={`/recipe/${r.id}`}>
                        <RecipeCard recipe={r} />
                    </Link>
                )}
            </div>
            <RecipePagination
                currentPage={currentPage}
                onPageChange={handlePageChange}
                itemsPerPage={itemsPerPage}
                itemCount={filtered.length}
            />
        </div>
    )
}