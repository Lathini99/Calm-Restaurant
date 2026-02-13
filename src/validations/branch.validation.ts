import * as z from 'zod';

export const branchSchema = z.object({
  //branchId: z.string().min(1, { message: 'Branch ID is required' }),
  branchName: z.string().min(1, { message: 'Branch name is required' }),
  //branchCode: z.string().min(1, { message: 'Branch code is required' }),
  //description: z.string().optional(), // Optional description field
  //address: z.string().min(1, { message: 'Address is required' }), // Address of the branchcontactNumber: z.string().min(10, { message: 'Valid contact number is required' }).optional(),
  //fileUpload: z.array(z.string()).min(1, { message: 'Upload the file' }), // File upload (e.g., branch image)
  // Optional fields
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
});

export type Branch = z.infer<typeof branchSchema>;
