import axiosInstance from '@/lib/axiosAuth';
import { Table, TableConstantsResponse } from '@/types';

export interface GetTablesResponse {
  tables: Table[];
  totalPages: number;
  totalTables: number;
  currentPage: number;
}

export const getTables = async (
  page: number = 1,
  searchValue: string = '',
  searchField: string = 'firstName',
  branchIds?: string[] | string // Accept branchIds or single branchId
): Promise<GetTablesResponse> => {
  let url = `/tables?page=${page}`;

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
      tables: Table[];
      totalPages: number;
      totalTables: number;
      currentPage: number;
    };
  }>(url);

  return {
    tables: response.data.data.tables,
    totalPages: response.data.data.totalPages,
    totalTables: response.data.data.totalTables,
    currentPage: response.data.data.currentPage,
  };
};

export const getTableById = async (id: string): Promise<Table | null> => {
  try {
    const response = await axiosInstance.get<{ data: Table }>(
      `/tables/${id}`
    );
    return response.data.data;
  } catch (error) {
    console.error('Error fetching customers:', error);
    return null;
  }
};

export const addTable = async (
  Table: Omit<Table, '_id' | 'createdAt' | 'updatedAt' | '__v'>
): Promise<any> => {
  const response = await axiosInstance.post('/tables', Table);
  return response;
};

export const updateTable = async (
  id: string,
  Table: Partial<Omit<Table, '_id' | 'createdAt' | 'updatedAt' | '__v'>>
): Promise<any> => {
  const response = await axiosInstance.patch(`/tables/${id}`, Table);
  return response;
};

export const deleteTable = async (id: string): Promise<any> => {
  const response = await axiosInstance.delete(`/tables/${id}`);
  return response;
};

export const getTableConstants =
  async (): Promise<TableConstantsResponse> => {
    const response = await axiosInstance.get<{
      data: TableConstantsResponse;
    }>('/table-constants');
    return response.data.data;
  };

// export const getCoupons = async (): Promise<CustomerConstantsResponse> => {
//   const response = await axiosInstance.get<{ data: CustomerConstantsResponse }>(
//     '/discount-constant?cuponStatus=all'
//   );
//   return response.data.data;
// };
