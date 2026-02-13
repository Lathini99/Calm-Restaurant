import axiosInstance from '@/lib/axiosAuth';
import { UserBranch } from '@/types';
// import { toast } from 'react-toastify';

export interface GetBranchesResponse {
  branches: UserBranch[]; // The array of branches returned by the API
}

// Fetch all branches with pagination and search functionality
export const getAllBranches = async (
 // page: number = 1,
  searchValue: string = '',
  searchField: string = 'branchName'
): Promise<GetBranchesResponse> => {
  let url = `/tenant-branch`;

  if (searchValue) {
    url += `?${searchField}=${encodeURIComponent(searchValue)}`;
  }

  const response = await axiosInstance.get<{ data: UserBranch[] }>(url);

  return {
    branches: response.data.data,
  };
};

// Fetch a specific branch by its ID
export const getBranchById = async (id: string): Promise<UserBranch | null> => {
  try {
    const response = await axiosInstance.get<{ data: UserBranch }>(
      `/tenant-branch/${id}`
    );
    return response.data.data; // Access the `data` field
  } catch (error) {
    console.error('Error fetching branch:', error);
    return null;
  }
};

// Update an existing branch
export const updateBranch = async (
  id: string,
  branch: Partial<Omit<UserBranch, '_id' | 'createdAt' | 'updatedAt' | '__v'>>
): Promise<any> => {
  try {
    const response = await axiosInstance.patch(`/tenant-branch/${id}`, branch);
    // toast.success(response.data.message);
    return response;
  } catch (error: any) {
    // toast.error(error.response?.data?.message);
    throw error;
  }
};

// Add a new branch
export const addBranch = async (
  branch: Omit<UserBranch, '_id' | 'createdAt' | 'updatedAt' | '__v'>
): Promise<any> => {
  try {
    const response = await axiosInstance.post('/tenant-branch', branch);
    // toast.success(response.data.message);
    return response;
  } catch (error: any) {
    // toast.error(error.response?.data?.message);
    throw error;
  }
};

// Delete a branch
export const deleteBranch = async (id: string): Promise<any> => {
  try {
    const response = await axiosInstance.delete(`/tenant-branch/${id}`);
    // toast.success(response.data.message);
    return response;
  } catch (error: any) {
    // toast.error(error.response?.data?.message);
    throw error;
  }
};
