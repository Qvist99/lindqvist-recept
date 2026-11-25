import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
} from "@/components/ui/pagination"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface RecipePaginationProps {
    currentPage: number;
    onPageChange: (page: number) => void;
    itemsPerPage: number;
    itemCount: number;
}

export const RecipePagination = ({ currentPage, onPageChange, itemsPerPage, itemCount }: RecipePaginationProps) => {
    const lowDisplayedCount = (currentPage - 1) * itemsPerPage + 1;

    return (
        <div className=" flex max-lg:justify-center lg:justify-between items-center mt-4 ">
            <div className="text-sm text-muted-foreground hidden lg:block">
                Showing {lowDisplayedCount} - {Math.min(lowDisplayedCount + itemsPerPage - 1, itemCount)} of {itemCount} recipes
            </div>
            <Pagination className="w-fit mx-0">
                <PaginationContent>
                    <PaginationItem>
                        <Button
                            size="icon-lg"
                            variant="outline"
                            onClick={() => onPageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                            className="cursor-pointer flex"
                        >
                            <ChevronLeft />
                        </Button>
                    </PaginationItem>

                    {/* Smaller screens */}
                    <PaginationItem className="lg:hidden">
                        <span className="px-4 text-sm text-muted-foreground">
                            Sida {currentPage} av {Math.ceil(itemCount / itemsPerPage)}
                        </span>
                    </PaginationItem>

                    {/* Bigger screens */}
                    {getPageItems(currentPage, Math.ceil(itemCount / itemsPerPage)).map((item) =>
                        typeof item === "number" ? (
                            <PaginationItem key={item} className="hidden lg:block">
                                <Button
                                    size="icon-lg"
                                    variant={item === currentPage ? "default" : "outline"}
                                    aria-current={item === currentPage ? "page" : undefined}
                                    aria-label={`Sida ${item}`}
                                    onClick={() => onPageChange(item)}
                                    className="cursor-pointer transition-none"
                                >
                                    {item}
                                </Button>
                            </PaginationItem>
                        ) : (
                            <PaginationItem key={item} className="size-9 hidden lg:flex items-center justify-center">
                                <PaginationEllipsis />
                            </PaginationItem>
                        )
                    )
                    }

                    <PaginationItem>
                        <Button
                            size="icon-lg"
                            variant="outline"
                            onClick={() => onPageChange(currentPage + 1)}
                            disabled={currentPage === Math.ceil(itemCount / itemsPerPage)}
                            className="cursor-pointer"
                        >
                            <ChevronRight />
                        </Button>
                    </PaginationItem>
                </PaginationContent>
            </Pagination>

        </div>
    );
}


type PageItem = number | "ellipsis-start" | "ellipsis-end"
function getPageItems(current: number, total: number): PageItem[] {

    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
    if (current <= 4) return [1, 2, 3, 4, 5, "ellipsis-end", total];
    if (current >= total - 3)
        return [1, "ellipsis-start", total - 4, total - 3, total - 2, total - 1, total];
    return [1, "ellipsis-start", current - 1, current, current + 1, "ellipsis-end", total];

}