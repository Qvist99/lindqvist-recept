import { MergeDeep } from "type-fest";
import { Database as DatabaseGenerated } from "./types";
import type { ingredient, breadcrumb } from "../types";
// Override the type for a specific column in a view:
export type Database = MergeDeep<
    DatabaseGenerated,
    {
        public: {
            Tables: {
                recipes: {
                    Row: {
                        ingredients: ingredient[];
                        breadcrumbs: breadcrumb[];
                    };
                };
            };
        };
    }
>;
