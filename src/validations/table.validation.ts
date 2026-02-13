import * as z from 'zod';

export const AddTableSchema = z.object({
  tableNo: z
    .string()
    // .regex(/^\+?[1-9]\d{1,14}$/, {
    //   message: 'Invalid table number',
    // })
    .min(1, {
      message: 'Table Number is required',
    }),
  tableName: z.string().min(1, { message: 'Table Name is required' }),
  tableHeadCount: z.string().min(1, { message: 'Head Count is required' }),
  tableStatus: z.string().min(1, { message: 'Select Table status' }),
});

export type AddTableFormValues = z.infer<typeof AddTableSchema>;
