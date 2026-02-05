/** @format */

import { defineField, defineType } from "sanity";

export const style = defineType({
  name: "style",
  title: "Style",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Style Name",
      type: "string", // e.g., "Long Sleeve", "Short Sleeve"
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "reference",
      to: [{ type: "category" }],
    }),
  ],
});
