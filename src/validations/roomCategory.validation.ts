import * as z from 'zod';

export const roomCategorySchema = z.object({
    categoryName: z.string().min(1, "Category Name is required."),
    bedType: z.string().min(1, "Bed Type is required."), // Assuming bedType is a required dropdown
    adultMaxCount: z
        .string()
        .regex(/^\d+$/, "Adult Max Count must be a number.")
        .min(1, "Adult Max Count is required."),
    childMaxCount: z
        .string()
        .regex(/^\d+$/, "Child Max Count must be a number.")
        .min(1, "Child Max Count is required."),
    vat: z
        .string()
        .regex(/^\d+$/, "VAT must be a number.")
        .min(1, "VAT is required."),
    discount: z
        .string()
        .regex(/^\d+$/, "Discount must be a number.")
        .min(1, "Discount is required."),
    bedOnlyPrice: z
        .string()
        .regex(/^\d+$/, "Bed Only Price must be a number.")
        .min(1, "Bed Only Price is required."),
    hbPercentage: z
        .string()
        .regex(/^\d+$/, "Half Board Percentage must be a number.")
        .min(1, "Half Board Percentage is required."),
    fbPercentage: z
        .string()
        .regex(/^\d+$/, "Full Board Percentage must be a number.")
        .min(1, "Full Board Percentage is required."),
    bbPercentage: z
        .string()
        .regex(/^\d+$/, "Bed & Breakfast Percentage must be a number.")
        .min(1, "Bed & Breakfast Percentage is required."),
    // mainImage: z.string().url("Main Image must be a valid URL."),
    // images: z.array(z.string().url("Each image must be a valid URL.")),
    tag: z.string().optional(),
    allowExtraBed: z.boolean(),
    extraBedPrice: z
        .string()
        .regex(/^\d*$/, "Extra Bed Price must be a number.")
        .optional(),
    description: z.string().optional(),
    // facilities: z.array(z.string()).min(1, "At least one facility must be selected."), // Validation for facility checkboxes
    //  isDeleted: z.boolean(),
});
