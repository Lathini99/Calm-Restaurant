// import * as z from "zod";

// export const menuSchema = z.object({
//   menuId: z.string().min(1, "Food Code is required."),
//   foodName: z
//     .string()
//     .min(1, "Food Name is required.")
//     .regex(/^[A-Za-z\s]+$/, "Food Name cannot contain numbers or special characters."),
//   category: z.string().min(1, "Category is required."),
//   mainImage: z.string().url("Main Image must be a valid URL.").optional(),
//   subImages: z.array(z.string().url("Each sub image must be a valid URL.")).max(5, "You can upload a maximum of 5 sub images."),
//   menuType: z.string().min(1, "Menu Tag Type is required."),

//   // Preprocess price to ensure it's a number, even if provided as a string
//   price: z.preprocess(
//     (value) => (value === "" ? undefined : Number(value)),
//     z
//       .number({
//         required_error: "Price is required.",
//         invalid_type_error: "Price must be a number.",
//       })
//       .min(0, "Price cannot be negative.")
//       .refine(value => /^\d+(\.\d{1,2})?$/.test(value.toString()), "Price must be a valid number with up to two decimal places.")
//   ),

//   // Preprocess discount to handle it as a number if provided as a string
//   discount: z.preprocess(
//     (value) => (value === "" ? undefined : Number(value)),
//     z
//       .number({
//         invalid_type_error: "Discount must be a number.",
//       })
//       .optional()
//       .refine(value => value === undefined || value >= 0, "Discount cannot be negative.")
//       .refine(value => value === undefined || /^\d+(\.\d{1,2})?$/.test(value.toString()), "Discount must be a valid number with up to two decimal places.")
//   ),

//   showInMenu: z.string().min(1, "Choose True or False"),
//   ingredients: z.string().optional(),
//   description: z.string().optional(),
// });


import * as z from "zod";

export const menuSchema = z.object({
  //branchId: z.array(z.string().min(1, 'Branch ID is required')).min(1, 'At least one branch is required'),
   branchId: z
      .array(z.string().min(1, 'Branch ID is required'))
      .min(1, 'At least one branch is required')
      .refine(
        (branches) => branches.length <= 1,
        { message: 'Only one branch can be selected in edit mode' }
      ),
  foodCode: z.string().min(1, "Food Code is required."),
  foodName: z
    .string()
    .regex(/^[A-Za-z\s]+$/, "Food Name cannot contain numbers or special characters.")
    .min(1, "Food Name is required."),

  // Validate category as an object with _id and categoryName
  //  category: z.object({
  //   _id: z.string().min(1, "Category ID is required."), // Ensure _id is provided
  //   categoryName: z.string().min(1, "Category Name is required."), // Ensure categoryName is provided
  // }),

  category: z.string().min(1, "Category ID is required."),

  mainImage: z.string().url("Main Image Required"),
  subImages: z.array(z.string().url("Each sub image must be a valid URL.")).max(5, "You can upload a maximum of 5 sub images."),
  menuType: z.string().min(1, "Menu Tag Type is required."),

  // Preprocess price to ensure it's a number, even if provided as a string
  price: z.preprocess(
    (value) => (value === "" ? undefined : Number(value)),
    z
      .number({
        required_error: "Price is required.",
        invalid_type_error: "Price must be a number.",
      })
      .min(0, "Price cannot be negative.")
      .refine(value => /^\d+(\.\d{1,2})?$/.test(value.toString()), "Price must be a valid number with up to two decimal places.")
  ),

  // Preprocess discount to handle it as a number if provided as a string
  discount: z.preprocess(
    (value) => (value === "" ? undefined : Number(value)),
    z
      .number({
        invalid_type_error: "Discount must be a number.",
      })
      .optional()
      .refine(value => value === undefined || value >= 0, "Discount cannot be negative.")
      .refine(value => value === undefined || value <= 100, "Discount cannot exceed 100%.")
      .refine(value => value === undefined || /^\d+(\.\d{1,2})?$/.test(value.toString()), "Discount must be a valid number with up to two decimal places.")
  ),

  showInMenu: z.preprocess(
    (value) => {
      if (typeof value === "string") {
        return value.toLowerCase() === "true";
      }
      return value;
    },
    z.boolean({ invalid_type_error: "Show In Menu must be a boolean (True or False)." })
  ),
  ingredients: z.string().optional(),
  description: z.string().optional(),
});
