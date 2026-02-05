/** @format */

import { defineArrayMember, defineField, defineType } from "sanity";

export const product = defineType({
  name: "product",
  title: "Product",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
    }),
    defineField({
      name: "price",
      title: "Price",
      type: "number",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "reference",
      to: [{ type: "category" }],
    }),
    defineField({
      name: "style",
      title: "Style",
      type: "reference",
      to: [{ type: "style" }],
      options: {
        filter: ({ document }) => {
          if (!document.category) {
            return {
              filter: "defined(category)",
            };
          }
          return {
            filter: "category._ref == $categoryId",
            params: { categoryId: (document.category as any)._ref },
          };
        },
      },
    }),
    defineField({
      name: "variants",
      title: "Variants (Colors)",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "variant",
          fields: [
            defineField({
              name: "color",
              title: "Color",
              type: "reference",
              to: [{ type: "color" }],
            }),
            defineField({
              name: "images",
              title: "Images",
              type: "array",
              of: [{ type: "image", options: { hotspot: true } }],
            }),
            defineField({
              name: "sizes",
              title: "Sizes & Availability",
              type: "array",
              of: [
                defineArrayMember({
                  type: "object",
                  fields: [
                    defineField({
                      name: "size",
                      title: "Size",
                      type: "reference",
                      to: [{ type: "size" }],
                    }),
                    defineField({
                      name: "soldOut",
                      title: "Sold Out",
                      type: "boolean",
                      initialValue: false,
                    }),
                  ],
                  preview: {
                    select: {
                      title: "size.name",
                      subtitle: "soldOut",
                    },
                    prepare(selection) {
                      const { title, subtitle } = selection;
                      return {
                        title: title,
                        subtitle: subtitle ? "Sold Out" : "Available",
                      };
                    },
                  },
                }),
              ],
            }),
          ],
          preview: {
            select: {
              title: "color.name",
              media: "images.0",
            },
          },
        }),
      ],
    }),
    defineField({
      name: "reviews",
      title: "Reviews",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "name",
              title: "Reviewer Name",
              type: "string",
            }),
            defineField({
              name: "rating",
              title: "Rating (1-5)",
              type: "number",
              validation: (Rule) => Rule.min(1).max(5),
            }),
            defineField({
              name: "review",
              title: "Review Text",
              type: "text",
            }),
          ],
        }),
      ],
    }),
  ],
});
