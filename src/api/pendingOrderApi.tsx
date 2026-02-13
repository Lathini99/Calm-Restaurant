import axiosInstance from '@/lib/axiosAuth';
import { PendingOrders } from '@/types';
// import { toast } from 'react-toastify';


export interface GetPendingReservationsResponse {
    pendingReservations: PendingOrders[];
    totalPages: number;
    currentPages: number;
    totalPendingReservations: number;
}

export const getAllPendingReservations = async (
    page: number = 1,
    searchValue: string = '',
    searchField: string = ''
): Promise<GetPendingReservationsResponse> => {
    let url = `/pending-reservations?page=${page}`;

    if (searchValue) {
        url += `&${searchField}=${encodeURIComponent(searchValue)}`;
    }

    const response = await axiosInstance.get<{
        data: { pendingReservations: PendingOrders[]; totalPages: number; totalActivities: number; currentPages: number };
    }>(url);

    return {
        pendingReservations: response.data.data.pendingReservations,
        totalPages: response.data.data.totalPages,
        currentPages: response.data.data.currentPages,
        totalPendingReservations: response.data.data.totalActivities,
    };
};

export const deletePendingReservation = async (reservationId: string): Promise<any> => {
    try {
        const response = await axiosInstance.delete(`/pending-reservations/${reservationId}`);
        // toast.success(response.data.message);
        return response;
    } catch (error: any) {
        // toast.error(error.response?.data?.message)
        throw error;
    }
};