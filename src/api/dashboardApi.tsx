import axiosInstance from '@/lib/axiosAuth';
import { HotelOverview } from '@/types';

export const fetchHotelOverview = async (): Promise<HotelOverview> => {
  const response = await axiosInstance.get<{ data: HotelOverview }>(
    '/dashboard-overview'
  );
  console.log(
    '🚀 ~ fetchHotelOverview ~ response.data.data:',
    response.data.data
  );
  return response.data.data;
};

export interface TotalSalesData {
  period: string;
  totalSalesAmount: number;
  invoiceCount: number;
}

export const fetchTotalSales = async (
  year: number,
  period: string
): Promise<TotalSalesData[]> => {
  try {
    const url = `/dashboard/total-sales?period=${period}&year=${year}`;

    const response = await axiosInstance.get<{ data: TotalSalesData[] }>(url);
    return response.data.data;
  } catch (error) {
    console.error(`Error fetching total sales for period ${period}:`, error);
    throw error;
  }
};
