import * as z from 'zod';

export const AddOrderSchema = z.object({
  branchId: z.string().min(1, { message: 'Branch is required' }),
  orderId: z.string().min(1, { message: 'Order ID is required' }),
  orderType: z.string().min(1, { message: 'Order Type is required' }),
  assigner: z.string().min(1, { message: 'Assigner is required' }),
  paymentStatus: z.string().min(1, { message: 'Payment Status is required' }),
  orderStatus: z.string().min(1, { message: 'Order Status is required' }),
  paymentMethod: z.string().min(1, { message: 'Payment Method is required' }),
  location: z.string().min(1, { message: 'Location is required' }),
  paymentRemark: z.string().optional(),
  needToAddBill: z.string().optional(),
  roomNo: z.string().optional(),
  tableNo: z.string().optional(),
  customer: z.object({
    contactNo: z.string().min(1, { message: 'Contact Number is required' }),
    title: z.string().min(1, { message: 'Title is required' }),
    firstName: z.string().min(1, { message: 'First Name is required' }),
    lastName: z.string().min(1, { message: 'Last Name is required' }),
    email: z
      .string()
      .email({ message: 'Invalid email address' })
      .min(1, { message: 'Email is required' }),
    onPersonDiscount: z.string().optional(),
    couponCode: z.string().optional(),
  }),
  arrivalTime: z.string().optional(),
  address: z.string().optional(),
  departureTime: z.string().optional(),

  menuId: z.string().optional(),
  price: z.string().optional(),
  quantity: z.string().optional(),

  productName: z.string().optional(),
  productRemark: z.string().optional(),
  productPrice: z.string().optional(),
  billNo: z.string().optional(),

  note: z.string().optional(),
});

export type AddOrderFormValues = z.infer<typeof AddOrderSchema>;

export const EditOrderSchema = z.object({
  branchId: z.string().optional(),
  orderId: z.string().optional(),
  orderType: z.string().optional(),
  assigner: z.string().optional(),
  paymentStatus: z.string().optional(),
  orderStatus: z.string().optional(),
  paymentMethod: z.string().optional(),
  location: z.string().optional(),
  paymentRemark: z.string().optional(),
  needToAddBill: z.string().optional(),
  roomNo: z.string().optional(),
  tableNo: z.string().optional(),
  customer: z.object({
    _id: z.string().optional(),
    contactNo: z.string().optional(),
    title: z.string().optional(),
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    email: z.string().email({ message: 'Invalid email address' }).optional(),
    onPersonDiscount: z.string().optional(),
    couponCode: z.string().optional(),
  }),
  arrivalTime: z.string().optional(),
  address: z.string().optional(),
  departureTime: z.string().optional(),

  menuId: z.string().optional(),
  price: z.string().optional(),
  quantity: z.string().optional(),

  productName: z.string().optional(),
  productRemark: z.string().optional(),
  productPrice: z.string().optional(),
  billNo: z.string().optional(),

  note: z.string().optional(),
});

export type EditOrderFormValues = z.infer<typeof EditOrderSchema>;
