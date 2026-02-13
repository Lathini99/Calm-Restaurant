import axiosInstance from '@/lib/axiosAuth';
import { Customer, CustomerConstantsResponse } from '@/types';

export interface GetCustomersResponse {
  customers: Customer[];
  totalPages: number;
  totalCustomers: number;
  currentPage: number;
}

export const getCustomers = async (
  page: number = 1,
  searchValue: string = '',
  searchField: string = 'firstName',
  branchIds?: string[] | string // Accept branchIds or single branchId
): Promise<GetCustomersResponse> => {
  let url = `/customers?page=${page}`;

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
    data: {
      customers: Customer[];
      totalPages: number;
      totalCustomers: number;
      currentPage: number;
    };
  }>(url);

  return {
    customers: response.data.data.customers,
    totalPages: response.data.data.totalPages,
    totalCustomers: response.data.data.totalCustomers,
    currentPage: response.data.data.currentPage,
  };
};

export const getCustomerById = async (id: string): Promise<Customer | null> => {
  try {
    const response = await axiosInstance.get<{ data: Customer }>(
      `/customers/${id}`
    );
    return response.data.data;
  } catch (error) {
    console.error('Error fetching customers:', error);
    return null;
  }
};

export const addCustomer = async (
  Customer: Omit<Customer, '_id' | 'createdAt' | 'updatedAt' | '__v'>
): Promise<any> => {
  const response = await axiosInstance.post('/customers', Customer);
  return response;
};

export const updateCustomer = async (
  id: string,
  Customer: Partial<Omit<Customer, '_id' | 'createdAt' | 'updatedAt' | '__v'>>
): Promise<any> => {
  const response = await axiosInstance.patch(`/customers/${id}`, Customer);
  return response;
};

export const deleteCustomer = async (id: string): Promise<any> => {
  const response = await axiosInstance.delete(`/customers/${id}`);
  return response;
};

export const getCustomerConstants =
  async (): Promise<CustomerConstantsResponse> => {
    const response = await axiosInstance.get<{
      data: CustomerConstantsResponse;
    }>('/customer-constants');
    return response.data.data;
  };

export const getCoupons = async (): Promise<CustomerConstantsResponse> => {
  const response = await axiosInstance.get<{ data: CustomerConstantsResponse }>(
    '/discount-constant?cuponStatus=all'
  );
  return response.data.data;
};
