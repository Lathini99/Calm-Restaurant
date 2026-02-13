import axiosInstance from '@/lib/axiosAuth';
import { Party, PartyConstantsResponse,Role } from '@/types';
// import { toast } from 'react-toastify';

export interface GetPartiesResponse {
  parties: Party[];
  totalPages: number;
  totalUsers: number;
  currentPage: number;
}

export const getRoles = async (): Promise<Role[]> => {
  const response = await axiosInstance.get<{ data: { roles: Role[] } }>(
    '/roles'
  );
  return response.data.data.roles;
};

// Fetch the list of external parties with optional search functionality
export const getParties = async (
  page: number = 1,
  searchValue: string = '',
  searchField: string = 'firstName',
  branchIds?: string[] | string 
): Promise<GetPartiesResponse> => {
  let url = `/external-users?page=${page}`;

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
      data: {
        users: Party[];
        totalUsers: number;
        totalPages: number;
        currentPage: number;
      };
    };
  }>(url);

  return {
    parties: response.data.data.data.users,
    totalPages: response.data.data.data.totalPages,
    totalUsers: response.data.data.data.totalUsers,
    currentPage: response.data.data.data.currentPage,
  };
};

// Fetch a single external party by ID
export const getPartyById = async (id: string): Promise<Party | null> => {
  try {
    const response = await axiosInstance.get<{ data: Party }>(`/external-users/${id}`);
    return response.data.data;
  } catch (error) {
    console.error('Error fetching party:', error);
    return null;
  }
};

// Add a new external party
export const addParty = async (
  party: Omit<Party, '_id' | 'createdAt' | 'updatedAt' | '__v'>
): Promise<any> => {
  try {
    const response = await axiosInstance.post('/external-users', party);
    // toast.success(response.data.message);
    return response;
  } catch (error: any) {
    // toast.error(error.response?.data?.message);
    throw error;
  }
};

// Update an existing external party
export const updateParty = async (
  id: string,
  party: Partial<Omit<Party, '_id' | 'createdAt' | 'updatedAt' | '__v'>>
): Promise<any> => {
  try {
    const response = await axiosInstance.patch(`/external-users/${id}`, party);
    // toast.success(response.data.message);
    return response;
  } catch (error: any) {
    // toast.error(error.response?.data?.message);
    throw error;
  }
};

// Delete an external party by ID
export const deleteParty = async (id: string): Promise<any> => {
  try {
    const response = await axiosInstance.delete(`/external-users/${id}`);
    // toast.success(response.data.message);
    return response;
  } catch (error: any) {
    // toast.error(error.response?.data?.message);
    throw error;
  }
};

// Fetch constants related to external parties (e.g., roles, branches, etc.)
export const getPartyConstants = async (): Promise<PartyConstantsResponse> => {
  try {
    const response = await axiosInstance.get<{ data: PartyConstantsResponse }>('/vehicleType-constants');
    return response.data.data;
  } catch (error) {
    console.error('Error fetching party constants:', error);
    throw error;
  }
};
