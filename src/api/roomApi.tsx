import axiosInstance from '@/lib/axiosAuth';
import { Room } from '@/types';
// import { toast } from 'react-toastify';

export interface GetRoomsResponse {
  rooms: Room[];
  totalPages: number;
  currentPages: number;
  totalRooms: number;
}


export const getRooms = async (
  page: number = 1,
  searchValue: string = '',
  searchField: string = 'roomNo'
): Promise<GetRoomsResponse> => {
  let url = `/rooms?page=${page}`;

  if (searchValue) {
    url += `&${searchField}=${encodeURIComponent(searchValue)}`;
  }

  const response = await axiosInstance.get<{
    data: { rooms: Room[]; totalPages: number; totalRooms: number; currentPages: number };
  }>(url);

  return {
    rooms: response.data.data.rooms,
    totalPages: response.data.data.totalPages,
    currentPages: response.data.data.currentPages,
    totalRooms: response.data.data.totalRooms,
  };
};

export const getRoomById = async (id: string): Promise<Room | null> => {
  try {
    const response = await axiosInstance.get<{ data: Room }>(`/rooms/${id}`);
    return response.data.data;
  } catch (error) {
    console.error('Error fetching room:', error);
    return null;
  }
};


export const addRoom = async (
  room: Omit<Room, '_id' | 'createdAt' | 'updatedAt' | '__v'>
): Promise<any> => {
  try {
    const response = await axiosInstance.post('/rooms', room);
    // toast.success(response.data.message);
    return response;
  } catch (error: any) {
    // toast.error(error.response?.data?.message)
    throw error;
  }
};

export const updateRoom = async (
  id: string,
  room: Partial<Omit<Room, '_id' | 'createdAt' | 'updatedAt' | '__v'>>
): Promise<any> => {
  try {
    const response = await axiosInstance.patch(`/rooms/${id}`, room);
    // toast.success(response.data.message);
    return response;
  } catch (error: any) {
    // toast.error(error.response?.data?.message)
    throw error;
  }
};

export const deleteRoom = async (id: string): Promise<any> => {
  try {
    const response = await axiosInstance.delete(`/rooms/${id}`);
    // toast.success(response.data.message);
    return response; 
  } catch (error: any) {
    // toast.error(error.response?.data?.message)
    throw error;
  }
};

