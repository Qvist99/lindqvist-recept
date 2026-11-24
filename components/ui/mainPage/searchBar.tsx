"use client";
import { Input } from "@/components/ui/input"

interface SearchBarProps {
    onSearch?: (query: string) => void;
}

export const SearchBar = ({ onSearch }: SearchBarProps) => {
    return (
        <div className="mt-4">
            <Input
                type="text"
                placeholder="Sök recept..."
                className="h-11 bg-card"
                onChange={(e) => onSearch?.(e.target.value.toLowerCase())}
            />
        </div>

    );
}