import * as z from 'zod';

const passwordValidation = new RegExp(
  /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/
);

export const LoginFormSchema = z.object({
  email: z.string().email().min(1),
  password: z.string().min(1, { message: 'Please enter your password' }),
});

export type LoginFormValues = z.infer<typeof LoginFormSchema>;

// export const ResetPasswordFormSchema = z
//   .object({
//     password: z.string().optional(),
//     newPassword: z.string().min(8).regex(passwordValidation, {
//       message:
//         'Password must contain minimum 8 characters, at least one uppercase letter, one lowercase letter, one number, and one special character',
//     }),
//     confirmPassword: z.string(),
//   })
//   .refine((data) => data.newPassword === data.confirmPassword, {
//     message: "Passwords don't match",
//     path: ['confirmPassword'],
//   });

// export type ResetPasswordFormValues = z.infer<typeof ResetPasswordFormSchema>;



export const ForgotPasswordFormSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email address' }).min(1, { message: 'Email is required' }),
});

export type ForgotPasswordFormValues = z.infer<typeof ForgotPasswordFormSchema>;




export const EnterNewPasswordFormSchema = z.object({
  newPassword: z.string().min(8).regex(passwordValidation, {
    message:
      'Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number, and one special character',
  }),
});

export type EnterNewPasswordFormValues = z.infer<typeof EnterNewPasswordFormSchema>;


export const ChangePasswordFormSchema = z.object({
  email: z
    .string()
    .email({ message: 'Please enter a valid email address' })
    .min(1, { message: 'Email is required' }),
  currentPassword: z
    .string()
    .min(8, { message: 'Old password must be at least 8 characters long' }),
  newPassword: z
    .string()
    .min(8, { message: 'New password must be at least 8 characters long' })
    .regex(passwordValidation, {
      message:
        'New password must contain at least one uppercase letter, one lowercase letter, one number, and one special character',
    }),
});

export type ChangePasswordFormValues = z.infer<typeof ChangePasswordFormSchema>;