/** @format */

import { type SchemaTypeDefinition } from "sanity";
import { homepage } from "./homepage";
import { color } from "./color";
import { size } from "./size";
import { product } from "./product";
import { category } from "./category";
import { productPage } from "./productPage";
import { style } from "./style";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [homepage, color, size, product, category, productPage, style],
};
