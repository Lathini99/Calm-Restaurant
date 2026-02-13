import axiosInstance from '@/lib/axiosAuth';
import { Activities } from '@/types';
// import { toast } from 'react-toastify';


export interface GetActivitiesResponse {
  activities: Activities[];
  totalPages: number;
  currentPages: number;
  totalActivities: number;
}


export const getAllActivities = async (
  page: number = 1,
  searchValue: string = '',
  searchField: string = 'activityId'
): Promise<GetActivitiesResponse> => {
  let url = `/activities?page=${page}`;

  if (searchValue) {
    url += `&${searchField}=${encodeURIComponent(searchValue)}`;
  }

  const response = await axiosInstance.get<{
    data: { activities: Activities[]; totalPages: number; totalActivities: number; currentPages: number };
  }>(url);

  return {
    activities: response.data.data.activities,
    totalPages: response.data.data.totalPages,
    currentPages: response.data.data.currentPages,
    totalActivities: response.data.data.totalActivities,
  };
};

export const getActivityById = async (id: string): Promise<Activities | null> => {
  try {
    const response = await axiosInstance.get<{ data: Activities }>(`/activities/${id}`);
    return response.data.data;
  } catch (error) {
    console.error('Error fetching activity:', error);
    return null;
  }
};

export const updateActivity = async (
  id: string,
  activity: Partial<Omit<Activities, '_id' | 'createdAt' | 'updatedAt' | '__v'>>
): Promise<any> => {
  try {
    const response = await axiosInstance.patch(`/activities/${id}`, activity);
    // toast.success(response.data.message);
    return response;
  } catch (error: any) {
    // toast.error(error.response?.data?.message)
    throw error;
  }
};

export const addActivity = async (
  activity: Omit<Activities, '_id' | 'createdAt' | 'updatedAt' | '__v'>
): Promise<any> => {
  try {
    const response = await axiosInstance.post('/activities', activity);
    // toast.success(response.data.message);
    return response;
  } catch (error: any) {
    // toast.error(error.response?.data?.message)
    throw error;
  }
};

export const deleteActivity = async (id: string): Promise<any> => {
  try {
    const response = await axiosInstance.delete(`/activities/${id}`);
    // toast.success(response.data.message);
    return response;
  } catch (error: any) {
    // toast.error(error.response?.data?.message)
    throw error;
  }
};
