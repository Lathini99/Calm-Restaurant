import { z } from 'zod';

export const CouponSchema = z.object({
  // branchName: z.string().min(1, { message: 'Select a branch' }),
  branch: z
  .array(z.union([z.string(), z.object({ name: z.string() })])) // Accepts both strings and objects
  .refine((branches) => branches.length > 0, { message: 'At least one branch is required' })
  .transform((branches) => branches.map((branch) => (typeof branch === 'object' ? branch.name : branch))), // Ensure it's an array of strings
  couponCode: z.string().min(1, { message: 'Coupon code is required' }),
  couponName: z.string().min(1, { message: 'Coupon name is required' }),
  description: z.string().min(1, { message: 'Description is required' }),
  status: z.string().optional(),
  branchId: z.array(z.string().min(1, 'Branch ID is required')).min(1, 'At least one branch is required'),
});
