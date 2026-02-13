import * as z from 'zod';

// export const menuCategorySchema = z.object({
//   branchId: z.array(z.string().min(1, 'Branch ID is required')).min(1, 'At least one branch is required'),
//   // branchName: z.string().min(1, { message: "Select a branch"}),
//   categoryName: z.string().min(1, { message: 'Food category is required' }),
//   description: z.string().min(1, "Description is required"),
  
// menuCategoryImage
// : z.string().min(1, "Menu category image is required"),
//   // fileUpload: z.array(z.string().optional()),
//   iconUpload: z.string().optional(),
//   menuCategoryIcon: z.string().min(1, "Menu category icon is required"),
// });

// export type MenuCategory = z.infer<typeof menuCategorySchema>;

export const menuCategorySchema = z.object({
  branchId: z
    .array(z.string().min(1, 'Branch ID is required'))
    .min(1, 'At least one branch is required')
    .refine(
      (branches) => branches.length <= 1,
      { message: 'Only one branch can be selected in edit mode' }
    ),
  categoryName: z.string().min(1, { message: 'Food category is required' }),
  description: z.string().min(1, 'Description is required'),
  menuCategoryImage: z.string().min(1, 'Menu category image is required'),
  iconUpload: z.string().optional(),
  menuCategoryIcon: z.string().min(1, 'Menu category icon is required'),
});

export type MenuCategory = z.infer<typeof menuCategorySchema>;
