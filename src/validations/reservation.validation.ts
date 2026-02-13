import * as z from 'zod';

export const CustomerSchema = z.object({
  id: z.string().optional(),
  email: z.string().email({ message: 'Invalid email address' }),
  customerId: z.string().optional(),
  title: z.string().min(1, { message: 'Title is required' }),
  firstName: z.string().min(1, { message: 'First name is required' }),
  lastName: z.string().min(1, { message: 'Last name is required' }),
  country: z.string().min(1, { message: 'Country is required' }),
  contactNo: z.string().min(1, { message: 'Contact number is required' }),
  nic: z.string().optional(),
  passport: z.string().optional(),
  gender: z.string().optional(),
  // address: z.string().optional(),
  nicFront: z.string().optional(),
  nicBack: z.string().optional(),
});

export const RoomSchema = z.object({
  roomNo: z.string().nonempty('Room Number is required.'),
  roomBoardType: z.string().nonempty('Room Board Type is required.'),
  roomType: z.string().nonempty('Room Type is required.'),
  description: z
    .string()
    .min(10, 'Description must be at least 10 characters.'),
  roomCategory: z.string().nonempty('Room Category is required.'),
  bedType: z.string().nonempty('Bed Type is required.'),
  maxCount: z.string().regex(/^\d+$/, 'Max Count must be a positive integer.'),
  floorNo: z.string().regex(/^\d+$/, 'Floor No must be a positive integer.'),
  price: z
    .string()
    .regex(/^\d+(\.\d{1,2})?$/, 'Price must be a positive number.'),
  facilities: z.array(z.string()).optional(),
  discount: z.string().optional(),
  vat: z.string().optional(),
  image: z.string().optional(),
});

export const AddReservationSchema = z.object({
  reservationId: z.string().min(1, { message: 'Reservation id is required' }),
  checkIn: z.string().nonempty('Check-in date is required'),
  checkOut: z.string().nonempty('Check-out date is required'),
  guestCountAdult: z
    .string()
    .min(1, { message: 'At least one adult guest is required' }),
  guestCountChild: z.string().optional(),
  coupon: z.string().optional(),
  roomCount: z.string().min(1, { message: 'At least one room is required' }),
  price: z.preprocess((val) => {
    // Attempt to convert the value to a number
    return parseFloat(val as string);
  }, z.number().positive({ message: 'Price must be a positive number' })),
  note: z.string().optional(),
  customer: CustomerSchema,
  facilities: z.array(z.string()).optional(),
  guests: z.array(CustomerSchema).optional(),
  roomDetails: z.array(z.string()).optional(),
  paymentStatus: z.string().min(1, { message: 'Payment status is required' }),
  paymentMethod: z.string().optional(),
  paymentDate: z.string().nonempty('Payment date is required'),
  paymentAmount: z.string().optional(),
  activities: z.string().optional(),
  remarks: z.string().optional(),
  billNo: z.string().min(1, { message: 'Bill number is required' }),
  roomCategory: z.string().optional(),
  roomBoardType: z.string().optional(),
  roomNo: z.string().optional(),
  bedType: z.string().optional(),
});

export type AddReservationFormValues = z.infer<typeof AddReservationSchema>;

export const EditReservationSchema = z.object({
  reservationId: z.string().min(1, { message: 'Reservation id is required' }),
  checkIn: z.string().optional(),
  checkOut: z.string().optional(),
  guestCountAdult: z.string().optional(),
  guestCountChild: z.string().optional(),
  coupon: z.string().optional(),
  roomCount: z.string().optional(),
  price: z
    .preprocess((val) => {
      // Attempt to convert the value to a number
      return parseFloat(val as string);
    }, z.number().positive({ message: 'Price must be a positive number' }))
    .optional(),
  note: z.string().optional(),
  customer: CustomerSchema.optional(),
  facilities: z.array(z.string()).optional(),
  guests: z.array(CustomerSchema).optional(),
  roomDetails: z.array(z.string()).optional(),
  paymentStatus: z.string().optional(),
  paymentMethod: z.string().optional(),
  paymentDate: z.string().optional(),
  paymentAmount: z.string().optional(),
  activities: z.string().optional(),
  remarks: z.string().optional(),
  billNo: z.string().optional(),
  roomCategory: z.string().optional(),
  roomBoardType: z.string().optional(),
  roomNo: z.string().optional(),
  bedType: z.string().optional(),
});

export type EditReservationFormValues = z.infer<typeof EditReservationSchema>;
