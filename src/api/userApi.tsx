import axiosInstance from '@/lib/axiosAuth';
import {
  SystemUser,
  DeleteResponse,
  Role,
} from '@/types';
// import { toast } from 'react-toastify';

interface GetUsersResponse {
  users: SystemUser[];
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

// export const getBranches = async (): Promise<Branch[]> => {
//   const response = await axiosInstance.get<{ data: { branches: Branch[] } }>(
//     '/branches'
//   );
//   return response.data.data.branches;
// };

// export const getUserConstants = async (): Promise<UserconstantsResponse> => {
//   const response = await axiosInstance.get<{ data: UserconstantsResponse }>(
//     '/user-constants'
//   );
//   return response.data.data;
// };

export const getUsers = async (
  page: number = 1,
  searchValue: string = '',
  searchField: string = 'firstName',
  branchIds?: string[] | string
): Promise<GetUsersResponse> => {
  let url = `/system-users?page=${page}`;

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
      users: SystemUser[];
      totalPages: number;
      totalUsers: number;
      currentPage: number;
    };
  }>(url);

  return {
    users: response.data.data.users,
    totalPages: response.data.data.totalPages,
    totalUsers: response.data.data.totalUsers,
    currentPage: response.data.data.currentPage,
  };
};

export const getUserById = async (id: string): Promise<SystemUser | null> => {
  try {
    const response = await axiosInstance.get<{ data: SystemUser }>(
      `/users/${id}`
    );
    return response.data.data;
  } catch (error) {
    console.error('Error fetching user:', error);
    return null;
  }
};

export const updateUser = async (
  id: string,
  systemUser: Partial<
    Omit<SystemUser, '_id' | 'createdAt' | 'updatedAt' | '__v'>
  >
): Promise<any> => {
  try {
    const response = await axiosInstance.patch(`/users/${id}`, systemUser);
    // toast.success(response.data.message);
    return response;
  } catch (error: any) {
    // toast.error(error.response?.data?.message);
    throw error;
  }
};

export const addUser = async (
  systemUser: Omit<SystemUser, '_id' | 'createdAt' | 'updatedAt'>
): Promise<any> => {
  try {
    const response = await axiosInstance.post('/users', systemUser);
    return response;
  } catch (error: any) {
    // toast.error(error.response?.data?.message);
    throw error;
  }
};

export async function deleteUser(userId: string): Promise<DeleteResponse> {
  try {
    const response = await axiosInstance.delete<DeleteResponse>(
      `/users/${userId}`
    );
    // toast.success(response.data.message);
    return response.data;
  } catch (error: any) {
    // toast.error(error.response?.data?.message);
    throw error;
  }
}

export const getUser = async (userId: string): Promise<SystemUser> => {
  const response = await axiosInstance.get<{ data: SystemUser }>(
    `/users/${userId}`
  );
  return response.data.data;
};
