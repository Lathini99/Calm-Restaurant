import * as z from "zod";

export const externalPartySchema = z.object({
  //branch: z.string().min(1, { message: "Branch is required" }),
   branch: z
    .array(z.union([z.string(), z.object({ name: z.string() })])) // Accepts both strings and objects
    .refine((branches) => branches.length > 0, { message: 'At least one branch is required' })
    .transform((branches) => branches.map((branch) => (typeof branch === 'object' ? branch.name : branch)))
    .refine(
      (branches) => branches.length <= 1,
      { message: 'Only one branch can be selected in edit mode' }
    ), // Ensure it's an array of strings
  firstName: z.string().min(1, { message: "First name is required" }),
  lastName: z.string().min(1, { message: "Last name is required" }),
  role: z.string().min(1, { message: "Role is Required" }),
  vehicleType: z.string().min(1, { message: "Vehicle type is required" }),
  vehicleNo: z.string().min(1, { message: "Vehicle No is required" }),
  nic: z.string().min(1, { message: "NIC is required" }),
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
  nicFront: z.string().min(1, { message: "NIC Front image is required" }),
  nicBack: z.string().min(1, { message: "NIC Back image is required" }),
});
