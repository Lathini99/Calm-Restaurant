import axiosInstance from '@/lib/axiosAuth';
import { Coupons } from '@/types';
// import { toast } from 'react-toastify';


export interface GetCouponsResponse {
  coupons: Coupons[];
  totalPages: number;
  currentPages: number;
  totalCoupons: number;
}

export const getAllCoupons = async (
  page: number = 1,
  searchValue: string = '',
  searchField: string = 'couponCode',
  branchIds?: string[] | string
): Promise<GetCouponsResponse> => {
  let url = `/coupons?page=${page}`;

  if (searchValue) {
    url += `&${searchField}=${encodeURIComponent(searchValue)}`;
  }

  if (branchIds) {
    // Handle multiple branch IDs by passing them as repeated query params
    if (Array.isArray(branchIds)) {
      branchIds.forEach((branchId) => {
        url += `&branchId=${branchId}`;
      });
    } else {
      url += `&branchId=${branchIds}`;
    }
  }

  const response = await axiosInstance.get<{
    data: { coupons: Coupons[]; totalPages: number; totalCoupons: number; currentPages: number };
  }>(url);

  return {
    coupons: response.data.data.coupons,
    totalPages: response.data.data.totalPages,
    currentPages: response.data.data.currentPages,
    totalCoupons: response.data.data.totalCoupons,
  };
};

export const getCouponById = async (id: string): Promise<Coupons | null> => {
  try {
    const response = await axiosInstance.get<{ data: Coupons }>(`/coupon/${id}`);
    return response.data.data;
  } catch (error) {
    console.error('Error fetching coupon:', error);
    return null;
  }
};

export const updateCoupon = async (
  id: string,
  coupon: Partial<Omit<Coupons, '_id' | 'createdAt' | 'updatedAt' | '__v'>>
): Promise<any> => {
  try {
    const response = await axiosInstance.patch(`/coupon/${id}`, coupon);
    // toast.success(response.data.message);
    return response;
  } catch (error: any) {
    // toast.error(error.response?.data?.message)
    throw error;
  }
};

export const addCoupon = async (
  coupon: Omit<Coupons, '_id' | 'createdAt' | 'updatedAt' | '__v'>
): Promise<any> => {
  try {
    const response = await axiosInstance.post('/coupon', coupon);
    // toast.success(response.data.message);
    return response;
  } catch (error: any) {
    // toast.error(error.response?.data?.message)
    throw error;
  }
};

export const deleteCoupon = async (id: string): Promise<any> => {
  try {
    const response = await axiosInstance.delete(`/coupon/${id}`);
    // toast.success(response.data.message);
    return response; // Now returning the response object
  } catch (error: any) {
    // toast.error(error.response?.data?.message)
    throw error;
  }
};
