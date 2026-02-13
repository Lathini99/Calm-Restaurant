// src/api/allRoomStatusApi.ts
import axiosInstance from '@/lib/axiosAuth';
import { AllRoomStatus } from '@/types';

export const allRoomsStatus = async (): Promise<AllRoomStatus[]> => {
    try {
        const response = await axiosInstance.get<{ data: AllRoomStatus[] }>('/all-rooms-status');
        return response.data.data;
    } catch (error) {
        console.error('Error fetching All Rooms Status:', error);
        return [];
    }
};
