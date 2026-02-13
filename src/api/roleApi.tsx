import axiosInstance from '@/lib/axiosAuth';
import { Role, Permission,RoleConstantsResponse } from '@/types';
// import { toast } from 'react-toastify';

export const getRoles = async (): Promise<Role[]> => {
    const response = await axiosInstance.get<{ data: { roles: Role[] } }>('/roles');
    return response.data.data.roles;
};

export const getRoleById = async (id: string): Promise<Role> => {
    const response = await axiosInstance.get<{ data: Role }>(`/roles/${id}`);
    return response.data.data;
};

export const createRole = async (
    role: Omit<Role, '_id' | 'createdAt' | 'updatedAt' | '__v'>
  ): Promise<any> => {
    try {
      const response = await axiosInstance.post('/roles', role);
      // toast.success(response.data.message);
      return response;
    } catch (error:any) {
      // toast.error(error.response?.data?.message)
      throw error;
    }
  };


export const updateRole = async (
    id: string,
    role: Partial<Omit<Role, '_id' | 'createdAt' | 'updatedAt' | '__v'>>
  ): Promise<any> => {
    try {
      const response = await axiosInstance.patch(`/roles/${id}`, role);
      // toast.success(response.data.message);
      return response;
    } catch (error: any) {
      // toast.error(error.response?.data?.message)
      throw error;
    }
  };

export const deleteRoleById = async (id: string): Promise<any> => {
  try {
    const response = await axiosInstance.delete(`/roles/${id}`);
    // toast.success(response.data.message);
    return response
  } catch (error: any) {
    // toast.error(error.response?.data?.message)
    throw error;
  }
};


export const getPermissions = async (): Promise<Permission[]> => {
    const response = await axiosInstance.get<{ data: any }>('/permissions');
    return response.data.data
};

// New code for fetching branches
export const getBranches = async (): Promise<Role[]> => {
  try {
      const response = await axiosInstance.get<{ data: { branches: Role[] } }>('/branches');
      return response.data.data.branches;
  } catch (error: any) {
      // toast.error('Error fetching branches');
      throw error;
  }
};

export const getRoleConstants = async (): Promise<RoleConstantsResponse> => {
  try {
    const response = await axiosInstance.get<{ data: RoleConstantsResponse }>('/role-constants');
    console.log("Full response from /role-constants:", response.data);
    return response.data.data;
  } catch (error) {
    console.error('Error fetching role constants:', error);
    throw error;
  }
};

