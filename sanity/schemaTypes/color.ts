/** @format */

import { defineField, defineType } from "sanity";

export const color = defineType({
  name: "color",
  title: "Color",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Color Name",
      type: "string",
    }),
    defineField({
      name: "code",
      title: "Color Code (Hex)",
      type: "string",
    }),
  ],
});
