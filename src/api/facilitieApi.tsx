import axiosInstance from '@/lib/axiosAuth';
import { Facilities } from '@/types';
// import { toast } from 'react-toastify';


export interface GetFacilitiesResponse {
  facilities: Facilities[];
  totalPages: number;
  totalFacilities: number;
  currentPages: number;
}

export const getAllFacilities = async (
  page: number = 1,
  searchValue: string = '',
  searchField: string = 'facilityId' 
): Promise<GetFacilitiesResponse> => {
  let url = `/facilities?page=${page}`;

  if (searchValue) {
    url += `&${searchField}=${encodeURIComponent(searchValue)}`;
  }

  const response = await axiosInstance.get<{
    data: { facilities: Facilities[]; totalPages: number; totalFacilities: number; currentPages: number };
  }>(url);

  return {
    facilities: response.data.data.facilities,
    totalPages: response.data.data.totalPages,
    totalFacilities: response.data.data.totalFacilities,
    currentPages: response.data.data.currentPages,
  };
};



export const getFacilityById = async (id: string): Promise<Facilities | null> => {
  try {
    const response = await axiosInstance.get<{ data: Facilities }>(`/facilities/${id}`);
    return response.data.data;
  } catch (error) {
    console.error('Error fetching facility:', error);
    return null;
  }
};

export const addFacility = async (
  // facility: Omit<Facilities, '_id' | 'createdAt' | 'updatedAt' | '__v'>
): Promise<void> => {
  try {
    // const response = await axiosInstance.post('/facilities', facility);
    // toast.success(response.data.message);
  } catch (error: any) {
    // toast.error(error.response?.data?.message)
    throw error;
  }
};

export const updateFacility = async (
  // id: string,
  // facility: Partial<Omit<Facilities, '_id' | 'createdAt' | 'updatedAt' | '__v'>>
): Promise<void> => {
  try {
    // const response = await axiosInstance.patch(`/facilities/${id}`, facility);
    // toast.success(response.data.message);
  } catch (error: any) {
    // toast.error(error.response?.data?.message)
    throw error;
  }
};

export const deleteFacility = async (id: string): Promise<any> => {
  try {
    const response = await axiosInstance.delete(`/facilities/${id}`);
    // toast.success(response.data.message);
    return response;
  } catch (error: any) {
    // toast.error(error.response?.data?.message)
    throw error;
  }
};