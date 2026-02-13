// import { ReactNode } from 'react';

export interface Customer {
  _id: string;
  email: string;
  customerId: string;
  title: string;
  firstName: string;
  lastName: string;
  country: string;
  contactNo: string;
  branch: { _id: string; name: string }[];
  branchId:
    | { _id: string; branchName: string }[]
    | { _id: string; branchName: string };
  // nic: string;
  // passport: string;
  // gender: string;
  // address: string;
  // nicFront: string;
  // nicBack: string;
  // reservation?: Reservation;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Reservation {
  orderId: string;
  _id: string;
  reservationId: string;
  productDetails: any[];
  // additionalActivities: Activity[];
  checkIn: string;
  checkOut: string;
  roomCount: string;
  guestCountAdult: string;
  guestCountChild: string;
  // roomType: string;
  // roomCategory: RoomCategory;
  activities: Activity[];
  customer: Customer;
  guests: Guests[];
  // room: Room;
  room: string;
  // roomNo: string;
  tableNo: string;
  roomNo: string;
  deliveryAddress: string;
  firstName: string;
  contactNo: string;
  nic: string;
  menuDetails: MenuDetail[];
  availableRooms: string;
  price: string;
  billNo: string;
  coupon: string;
  note: string;
  orderType: string;
  orderDetails: string;
  amount: string;
  orderStatus: string;
  location: string;
  paymentStatus: 'Paid' | 'Unpaid' | 'Advance' | 'Pending';
  paymentDetails: PaymentDetails[];
  roomDetails: RoomDetails[];
  additionalActivities: Activity[];
  // createdAt: Date;
  // updatedAt: Date;
}

export type MenuDetail = {
  menuId: {
    foodName: string;
  };
  price: string;
  quantity: string;
};

export type PaymentDetails = {
  paymentDate: Date;
  paymentAmount: string;
  paymentMethod: string;
};

export type RoomDetails = {
  roomCategoryId: RoomCategory;
  roomBoardType: string;
  roomNo: string;
  guests: Guests[];
  bedType: string;
};

export interface PendingReservations {
  roomCategoryDetails: any;
  _id: string;
  reservationId: string;
  customerName: string;
  time: Date | string;
  checkIn: Date;
  checkOut: Date;
  roomCount: string;
  guestCountAdult: string;
  guestCountChild: string;
  roomType: string;
  // roomCategory: RoomCategory;
  roomCategory: string;
  activities: string;
  customer?: Customer;
  room?: Room;
  roomNo: string;
  customerNo: string;
  firstName: string;
  contactNo: string;
  orderType: string;
  orderDetails: string;
  location: string;
  paymentStatus: string;
  nic: string;
  availableRooms: string;
  price: string;
  billNo: string;
  note: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface PendingOrders {
  roomCategoryDetails: undefined;
  reservationId: string;
  checkOut: Date;
  roomCount: string;
  guestCountAdult: string;
  guestCountChild: string;
  roomType: string;
  roomCategory: string;
  activities: string;
  roomNo: string;
  firstName: string;
  nic: string;
  availableRooms: string;
  price: string;
  billNo: string;
  note: string;
  // roomCategoryDetails: any;
  _id: string;
  // reservationId: any;
  customerName: string;
  checkIn: string;
  time: string;
  // checkOut: Date;
  // roomCount: string;
  // guestCountAdult: string;
  // guestCountChild: string;
  // roomType: string;
  // roomCategory: RoomCategory;
  // activities: string;
  // customer?: Customer;
  // room?: Room;
  customerNo: string;
  contactNo: string;
  // nic: string;
  // availableRooms: string;
  // price: string;
  orderType: string;
  orderDetails: string;
  location: string;
  paymentStatus: string;
  // billNo: string;
  // note: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface User {
  _id: string;
  username: string;
  email: string;
  password: string;
  role: Role;
  refreshToken: string[];
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Rooms {
  // extraBed: Boolean;
  // roomCountDetails: string;
  // availableRooms: string;
  _id: string;
  roomNo: string;
  roomStatus: string;
  // roomBoardType: string;
  // roomType: string;
  // description: string;
  roomCategory: RoomCategory | string;
  // bedType: string;
  // maxCount: string;
  floorNo: string;
  // price: string;
  // facilities: string[];
  createdAt?: Date;
  updatedAt?: Date;
  // guests: Guests[];
  // vat: string;
  images: string[];
  description: string;
}

export interface RoomCategory {
  value: any;
  label: any;
  categoryName: string;
  _id: string;
  bedType: string;
  adultMaxCount: any;
  childMaxCount: any;
  vat: any;
  discount: any;
  bedOnlyPrice: any;
  hbPercentage: any;
  fbPercentage: any;
  bbPercentage: any;
  // roomCount: any;
  // availableRoomCount: any;
  mainImage: string;
  images: string[];
  tag: string;
  allowExtraBed: boolean;
  extraBedPrice: string;
  description: string;
  facilities: any;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  //  categoryId: string;
  __v: number;
  // roomType: string;
  // image: string;
}

export interface AllRoomStatus {
  roomStatus: string;
  roomNo: string;
  floorNumber: string;
  rooms: Room[];
}

export interface Room {
  boardType: string;
  roomId: any;
  roomStatus: string;
  extraBed: Boolean;
  roomCountDetails: string;
  availableRooms: string;
  _id: string;
  roomNo: string;
  roomBoardType: string;
  roomType: string;
  description: string;
  roomCategory: RoomCategory | string | any;
  bedType: string;
  maxCount: string;
  floorNo: string;
  price: string;
  facilities: string[];
  createdAt?: Date;
  updatedAt?: Date;
  guests: Guests[];
  vat: string;
  images: string[];
}

export interface AllRoomStatus {
  floorNumber: string;
  roomNo: string;
  roomStatus: string;
  rooms: Room[];
}

export interface Activities {
  _id: string;
  icon: string;
  activityName: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  activityId: string;
  __v: number;
}

export interface Coupons {
  _id: string;
  couponId: string;
  couponCode: string;
  status: string;
  couponName: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
  __v: number;
  branch: { _id: string; name: string }[];
  branchId:
    | { _id: string; branchName: string }[]
    | { _id: string; branchName: string };
}

export interface Activity {
  activityId?: { activityName: string };
  activityName?: string;
  price: string;
  billNo: string;
  remarks: string;
}

export interface Facilities {
  _id: string;
  icon: string;
  facilityName: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  facilityId: string;
  __v: number;
}

export interface Reports {
  _id: string;
  reportId: string;
  description: string;
  year: string;
  quarter: string;
  dateOfSale: string;
  saleAmount: string;
  customer: Customer;
  reservation: Reservation;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface SystemUser {
  // isPendingEmail: string;
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  contactNo: string;
  branch: { _id: string; name: string }[];
  branchId:
    | { _id: string; branchName: string }[]
    | { _id: string; branchName: string };
  nic: string;
  //vehicleType: VehicleType | string;
  role: Role | string;
  isNewUser: boolean;
  isExternalUser: boolean;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
  isSendPendingEmail: boolean;
}

export interface UserconstantsResponse {
  map(arg0: (user: any) => any): any;
  data: any;
  roles: Record<string, string>;
  vw: Record<string, string>;
  coupons: Record<string, string>;
  countries: any;
}

export interface Role {
  // isSendPendingEmail: ReactNode;
  _id: string;
  roleId: string;
  role: string;
  roleName: string;
  branch: { _id: string; name: string }[];
  branchId:
    | { _id: string; branchName: string }[]
    | { _id: string; branchName: string };
  // permissions: Permission[];
  permissions: any[];
  allowedfor: string;
  externalUser: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Branch {
  _id: string;
  branchId: string;
  branch: string;
  branchName: string;
  permissions: Permission[];
  allowUser: string;
  externalUser: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ExternalParty {
  // isPendingEmail: string;
  _id: string;
  partId: string;
  branch: string;
  branchName: string;
  firstName: string;
  lastName: string;
  email: string;
  contactNo: string;
  nic: string;
  nicFront: string;
  nicBack: string;
  vehicleType: VehicleType | string;
  vehicleTypeName: string;
  vehicleNo: string;
  role: Role | string;
  isNewUser: boolean;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
  isSendPendingEmail: boolean;
}

export interface VehicleType {
  // isSendPendingEmail: ReactNode;
  _id: string;
  vehicleId: string;
  vehicle: string;
  vehicleName: string;
  permissions: Permission[];
  createdAt: string;
  updatedAt: string;

  // permission: Permission[];
}

export type Guests = {
  _id: string;
  passport: string;
  contactNo: string;
  firstName: string;
  lastName: string;
  email: string;
  nic: string;
  nicFront: string;
  nicBack: string;
  title: string;
  country: string;
};

export interface DeleteResponse {
  message: string;
}

export interface RoleProps {
  roleId: string;
  roleName: string;
  allowedfor: string; 
}


export interface Permission {
  key: any;
  checked: any;
  id: number | string | undefined;
  name: any;
}

export interface RoomConstantsResponse {
  map(arg0: (room: any) => any): any;
  data: any;
  roomCategory: Array<{ _id: string; categoryName: string }>;
  facilities: Array<{ _id: string; icon: string; facilityName: string }>;
  bedTypes: Record<string, string>;
  floorNumbers: Record<string, string>;
  roomStatus: Record<string, string>;
  tags: Record<string, string>;
  boardTypes: Record<string, string>;
}

export interface CustomerConstantsResponse {
  map(arg0: (customer: any) => any): any;
  data: any;
  genders: Record<string, string>;
  titles: Record<string, string>;
  countries: any;
}

export interface DiscountMap {}

export interface MenuCategory {
  _id: string;
  categoryId: string;
  menuCategoryImage: string;
  categoryName: string;
  foodName: string;
  branch: { _id: string; name: string }[];
  branchId:
    | { _id: string; branchName: string }[]
    | { _id: string; branchName: string };
  fileUpload: string;
  menuCategoryIcon: string;
  description: string;
  imageUrl: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface BasicMenuCategory {
  _id: string;
  categoryName: string;
}


export interface Party {
  _id: string;
  email: string;
  // customerId: string;
  // title: string;
  firstName: string;
  lastName: string;
  // country: string;
  branch: { _id: string; name: string }[];
  branchId:
    | { _id: string; branchName: string }[]
    | { _id: string; branchName: string };
  contactNo: string;
  vehicleType: string;
  vehicleNo: string;
  role: string;
  nic: string;
  // passport: string;
  // gender: string;
  // address: string;
  nicFront: string;
  nicBack: string;
  // reservation?: Reservation;
  createdAt?: Date;
  updatedAt?: Date;
  nicFrontImage?: string; // Add this property
  nicBackImage?: string; // Add this property
}

// export interface PartyConstantsResponse {
//   //roles: { label: string; value: string }[]; // List of available roles for external parties
//   //branches: { label: string; value: string }[]; // List of available branches
//   //vehicleType: { label: string; value: string }[]; // List of available vehicle types
//   map(arg0: (party: any) => any): any;
//   data: any;
//   vehicleType: Record<string, string>;
// }

export interface PartyConstantsResponse {
  vehicleType: Record<string, string>; // A key-value map of vehicle types
}

export interface RoleConstantsResponse {
  map(arg0: (tag: any) => any): any;
  data: Record<string, string>;
  BOTH: string;
  EXTERNAL_USER: string;
  SYSTEML_USER: string;
}
// export interface UserBranch {
//   _id: string;
//   name: string,
//   branchId: string;
//   // menuImage: string;
//   branchName: string;
//   branchCode: string;
//   // foodName: string;
//   // fileUpload: string;
//   // iconUpload: string;
//   // description: string;
//   // imageUrl: string;
//   createdAt?: Date;
//   updatedAt?: Date;
// }

// types.ts (or any other file where you define your types)

export interface MenuItem {
  _id: string;
  menuId: string;
  foodCode: string;
  foodName: string;
  category: string | { _id: string; categoryName: string };
  mainImage: string;
  subImages: string[];
  menuType: string;
  price: string; // Change this to string to match the API expectation
  discount: number; // Change this to string if the API also expects this as a string
  ingredients: string;
  description: string;
  branch: { _id: string; name: string }[];
  showInMenu: boolean;
  branchId:
    | { _id: string; branchName: string }[]
    | { _id: string; branchName: string };
}
// Define the interface for menu tags constants response
export interface MenuTagsConstantsResponse {
  map(arg0: (tag: any) => any): any;
  data: Record<string, string>;
  OUR_SPECIAL: string;
  TODAY_SPECIAL: string;
  FEATURED_SPECIAL: string;
}

export interface ReservationProps {
  statusName: string;
}

export interface MenuItem2 {
  menu: string;
  price: string;
  quantity: number;
}

export interface AdditionalProduct {
  productName: string;
  productRemark: string;
  productPrice: string;
  billNo: string;
}

export type MenuDetails = {
  menuId: string;
  price: string;
  quantity: string;
};

export interface ReservationForm {
  customer: {
    contactNo: string;
    title: string;
    firstName: string;
    lastName: string;
    email: string;
    onPersonDiscount: string;
    couponCode: string;
  };
  order: {
    branch: string;
    orderId: string;
    amount: string;
    orderType: string;
    assigner: string;
    orderStatus: string;
    paymentStatus: string;
    paymentMethod: string;
    location: string;
    paymentRemark: string;
  };
  menuDetails: MenuItem[];
  additionalProducts: AdditionalProduct[];
}

export interface UserBranch {
  _id: string; // Unique identifier for the branch
  branchId: string;
  branchName: string; // Name of the branch
  tenantId: string; // Tenant ID associated with the branch
  frontendUrl: string[]; // Array of URLs for the branch
}

export interface HotelOverview {
  todaysActiveCheckIns: number;
  todaysCompletedCheckOuts: number;
  totalInHotel: {
    adults: number;
    children: number;
  };
  totalAvailableRooms: number;
  totalOccupiedRooms: number;
  totalMaintenanceRooms: number;
}

export interface Table {
  firstName: string;
  lastName: string;
  contactNo: string;
  email: string;
  country: string;
  title: string;
  tableName: string;
  tableHeadCount: string;
  tables: string;
  tableId: any;
  tableStatus: string;
  branch: { _id: string; name: string }[]; // Update this to match the state type
  branchId: { _id: string; branchName: string }[]; // Update this to match the state type
  extraTable: Boolean;
  tableCountDetails: string;
  availabletables: string;
  _id: string;
  tableNo: string;
  tableBoardType: string;
  description: string;
  maxCount: string;
  floorNo: string;
  price: string;
  facilities: string[];
  createdAt?: Date;
  updatedAt?: Date;
  guests: Guests[];
  vat: string;
  images: string[];
  __v: number;
}

export interface TableConstantsResponse {
  map(arg0: (table: any) => any): any;
  data: any;
  genders: Record<string, string>;
  titles: Record<string, string>;
  countries: any;
}
