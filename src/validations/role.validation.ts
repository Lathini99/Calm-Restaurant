import * as z from 'zod';

export const RoleSchema = z.object({
  //role: z.string().min(1, { message: "Select a role"}),
  roleName: z.string().min(1, { message: 'Role name is required' }),
 //branch: z.string().min(1, "Branch is required"), 
  //allowUser: z.string().min(1, "User is required"), 
});
