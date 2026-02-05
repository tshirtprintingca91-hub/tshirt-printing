/** @format */

import { defineField, defineType } from "sanity";

export const category = defineType({
  name: "category",
  title: "Category",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
    }),
    defineField({
      name: "styles",
      title: "Styles (Display Only/Info)",
      type: "array",
      of: [{ type: "string" }],
      description:
        "A list of strings describing styles for this category (e.g. Long Sleeve, Short Sleeve).",
    }),
  ],
});
