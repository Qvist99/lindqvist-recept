import { RECIPE_TAGS } from "@/lib/types";

interface TagsProps {
    tags: string[]
}


export const Tags = ({ tags }: TagsProps) => {
    return (
        <div className="flex gap-2">
            {RECIPE_TAGS.filter(tag => tags.includes(tag.value)).map(tag => (
                <span key={tag.value} className="inline-block bg-accent px-1.5 py-0.5 rounded-lg text-accent-foreground font-semibold text-xs">{tag.label}</span>
            ))}
        </div>
    );
};