import { Ingredient } from "@/lib/types";
import { Card } from "@/components/ui/card";

interface IngredientsCardProps {
    ingredients: Ingredient[];
}

export const IngredientsCard = ({ ingredients }: IngredientsCardProps) => {
    return (
        <Card className="p-4">
            <p className="text-muted-foreground font-semibold">Ingredienser</p>

            {ingredients.map((ingredient, index) => (
                <div key={index} className="space-y-2">
                    <p className="text-accent-foreground font-semibold leading-4">{ingredient.group}</p>

                    <Seperator />

                    <ul className="list-disc list-inside font-serif text-base ">
                        {ingredient.items.map((item, itemIndex) => (
                            <li key={itemIndex} className="mb-2">
                                {item.amount && <span>{item.amount} </span>}
                                {item.unit && <span>{item.unit} </span>}
                                {item.item && <span>{item.item}</span>}
                            </li>
                        ))}
                    </ul>
                </div>
            ))}

        </Card>
    );
};



function Seperator() {
    return <hr className="border-t border-border" />;
}