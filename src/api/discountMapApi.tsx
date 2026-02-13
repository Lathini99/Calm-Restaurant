import axiosInstance from '@/lib/axiosAuth';
import { DiscountMap, MenuCategory } from '@/types';

export interface GetDiscountMapResponse {
  discountMaps: DiscountMap[];
  totalPages: number;
  currentPages: number;
  totalCoupons: number;
}

// Interface for the new API response structure
export interface GetDiscountConstantsResponse {
  menuCategory: MenuCategory[];

  coupons: { _id: string; couponCode: string; couponName: string; status: string }[];
}

export const getAllDiscountMap = async (
): Promise<GetDiscountMapResponse> => {
  let url = `/discount-maps`;

  const response = await axiosInstance.get<{
    data: { discountMaps: DiscountMap[]; totalPages: number; totalCoupons: number; currentPages: number };
  }>(url);
  return {
    discountMaps: response.data.data.discountMaps,
    totalPages: response.data.data.totalPages,
    currentPages: response.data.data.currentPages,
    totalCoupons: response.data.data.totalCoupons,
  };
};

export const addDiscountMap = async (
  discountMap: Omit<DiscountMap, '_id' | 'createdAt' | 'updatedAt' | '__v'>
): Promise<any> => {
  try {
    const response = await axiosInstance.post('/discount-map', discountMap);
    return response;
  } catch (error) {
    console.error('Error adding coupon:', error);
    throw error;
  }
};

// Fetch room categories and coupons from the new API
export const getDiscountConstants = async (): Promise<GetDiscountConstantsResponse> => {
  const url = `/discount-constant`;

  const response = await axiosInstance.get<{
    data: { menuCategory: MenuCategory[]; coupons: { _id: string; couponCode: string; couponName: string; status: string }[] };
  }>(url);

  return {
    menuCategory: response.data.data.menuCategory,
    coupons: response.data.data.coupons,
  };
};



