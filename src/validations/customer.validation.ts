// import * as z from 'zod';

// export const AddCustomerSchema = z.object({
//   contactNo: z
//     .string()
//     .regex(/^\+?[1-9]\d{1,14}$/, {
//       message: 'Invalid phone number',
//     })
//     .min(1, {
//       message: 'Contact Number is required',
//     }),
//   title: z.string().min(1, { message: 'Title is required' }),
//   firstName: z.string().min(1, { message: 'First name is required' }),
//   lastName: z.string().min(1, { message: 'Last name is required' }),
//   //nic: z.string().min(1, { message: 'NIC number is required' }),
//   //passport: z.string().optional(),
//   //gender: z.string().min(1, { message: 'Gender is required' }),
//   country: z.string().min(1, { message: 'Country is required' }),
//   // address: z.string().min(1, { message: 'Address is required' }),
//   email: z
//     .string()
//     .email({
//       message: 'Invalid email address',
//     })
//     .min(1, {
//       message: 'Email is required',
//     }),
//   nicFront: z.string().optional(),
//   nicBack: z.string().optional(),
// });

// export type AddCustomerFormValues = z.infer<typeof AddCustomerSchema>;


// import * as z from 'zod';

// export const AddCustomerSchema = z.object({
//   contactNo: z
//     .string()
//     .regex(/^\+?[1-9]\d{1,14}$/, {
//       message: 'Invalid phone number',
//     })
//     .min(1, {
//       message: 'Contact Number is required',
//     }),
//   title: z.string().min(1, { message: 'Title is required' }),
//   firstName: z
//     .string()
//     .min(1, { message: 'First name is required' })
//     .regex(/^[A-Za-z]+$/, { message: 'First name must only contain alphabetic characters' }), // Only alphabetic characters
//   lastName: z
//     .string()
//     .min(1, { message: 'Last name is required' })
//     .regex(/^[A-Za-z]+$/, { message: 'Last name must only contain alphabetic characters' }), // Only alphabetic characters
//   country: z.string().min(1, { message: 'Country is required' }),
//   email: z
//     .string()
//     .email({
//       message: 'Invalid email address',
//     })
//     .min(1, {
//       message: 'Email is required',
//     }),
//   nicFront: z.string().optional(),
//   nicBack: z.string().optional(),
// });

// export type AddCustomerFormValues = z.infer<typeof AddCustomerSchema>;

import * as z from 'zod';

export const AddCustomerSchema = z.object({
  contactNo: z
    .string()
    .regex(/^\+?[1-9]\d{1,14}$/, {
      message: 'Invalid phone number',
    })
    .min(1, {
      message: 'Contact Number is required',
    }),
  title: z.string().min(1, { message: 'Title is required' }),
  firstName: z
    .string()
    .min(1, { message: 'First name is required' })
    .regex(/^[A-Za-z]+$/, { message: 'First name must only contain alphabetic characters' }), // Only alphabetic characters
  lastName: z
    .string()
    .min(1, { message: 'Last name is required' })
    .regex(/^[A-Za-z]+$/, { message: 'Last name must only contain alphabetic characters' }), // Only alphabetic characters
  country: z.string().min(1, { message: 'Country is required' }),
  email: z
    .string()
    .email({
      message: 'Invalid email address',
    })
    .min(1, {
      message: 'Email is required',
    }),
  //branch: z.array(z.string()).min(1, { message: 'At least one branch is required' }),
  branch: z
  .array(z.union([z.string(), z.object({ name: z.string() })])) // Accepts both strings and objects
  .refine((branches) => branches.length > 0, { message: 'At least one branch is required' })
  .transform((branches) => branches.map((branch) => (typeof branch === 'object' ? branch.name : branch))), // Ensure it's an array of strings


  
});

export type AddCustomerFormValues = z.infer<typeof AddCustomerSchema>;
