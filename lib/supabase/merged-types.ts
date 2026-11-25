import { MergeDeep } from "type-fest";
import { Database as DatabaseGenerated } from "./types";
import type { Ingredient, Breadcrumb, RecipeTag, Instructions, Notes } from "../types";
// Override the type for a specific column in a view:
export type Database = MergeDeep<
    DatabaseGenerated,
    {
        public: {
            Tables: {
                recipes: {
                    Row: {
                        ingredients: Ingredient[];
                        breadcrumbs: Breadcrumb;
                        tags: RecipeTag[];
                        instructions: Instructions;
                        notes: Notes | null;
                    };
                };
            };
        };
    }
>;
