import axiosInstance from '@/lib/axiosAuth';
import { RoomConstantsResponse } from '@/types';


export const getRoomConstants = async (): Promise<RoomConstantsResponse> => {
    try {
        const response = await axiosInstance.get<{ data: RoomConstantsResponse }>('/room-constants');
        return response.data.data;
    } catch (error) {
        console.error('Error fetching room constants:', error);
        throw error;
    }
};

export const getFloorNo = async (): Promise<RoomConstantsResponse> => {
    try {
        const response = await axiosInstance.get<{ data: RoomConstantsResponse }>('/all-rooms-status');
        return response.data.data;
    } catch (error) {
        console.error('Error fetching room constants:', error);
        throw error;
    }
};



