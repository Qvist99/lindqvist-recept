import { MergeDeep } from "type-fest";
import { Database as DatabaseGenerated } from "./types";
import type { Ingredient, Breadcrumb, RecipeTag, Instructions } from "../types";
// Override the type for a specific column in a view:
export type Database = MergeDeep<
    DatabaseGenerated,
    {
        public: {
            Tables: {
                recipes: {
                    Row: {
                        ingredients: Ingredient[];
                        breadcrumb: Breadcrumb | null;
                        tags: RecipeTag[];
                        instructions: Instructions;
                    };
                };
            };
        };
    }
>;
