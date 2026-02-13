import * as z from "zod";

// Define a schema for the branch object
const branchSchema = z.object({
  _id: z.string().min(1, { message: "Branch ID is required" }),
  name: z.string().min(1, { message: "Branch name is required" }),
});

export const systemUserSchema = z.object({
  branch: z
  .array(branchSchema)
  .min(1, { message: "Select at least one branch" }),
  //branch: z.string().min(1, { message: "Select a branch"}),
  firstName: z.string().min(1, { message: "First name is required" }),
  lastName: z.string().min(1, { message: "Last name is required" }),
  nic: z.string().min(1, { message: "NIC number is required" }),
  role: z.string().min(1, { message: "Role is Required" }),
  vehicleType: z.string().optional(),
  vehicleNo: z.string().optional(),
  contactNo: z
    .string()
    .regex(/^\+?[1-9]\d{1,14}$/, {
      message: "Invalid phone number",
    })
    .min(1, {
      message: "Contact Number is required",
    }),
  email: z
    .string()
    .email({
      message: "Invalid email address",
    })
    .min(1, {
      message: "Email is required",
    }),
  nicFront: z.string().optional(),
  nicBack: z.string().optional(),
});

export type AddUserFormValues = z.infer<typeof systemUserSchema>;