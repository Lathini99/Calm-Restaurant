import * as z from 'zod';

export const RoomSchema = z.object({
    roomNo: z.string().nonempty("Room Number is required."),
    roomBoardType: z.string().nonempty("Room Board Type is required."),
    roomType: z.string().nonempty("Room Type is required."),
    description: z.string().min(10, "Description must be at least 10 characters."),
    roomCategory: z.string().nonempty("Room Category is required."),
    bedType: z.string().nonempty("Bed Type is required."),
    maxCount: z.string().regex(/^\d+$/, "Max Count must be a positive integer."),
    floorNo: z.string().regex(/^\d+$/, "Floor No must be a positive integer."),
    price: z.string().regex(/^\d+(\.\d{1,2})?$/, "Price must be a positive number."),
    facilities: z.array(z.string()).optional(),
    discount: z.string().optional(),
    vat: z.string().optional(),
    image: z.string().optional(),
});
export type AddRoomFormValues = z.infer<typeof RoomSchema>;