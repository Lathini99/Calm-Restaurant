import axiosInstance from '@/lib/axiosAuth';
import { MenuItem,MenuTagsConstantsResponse } from '@/types';

export interface GetMenusResponse {
  menus: MenuItem[];
  totalPages: number;
  currentPage: number;
  totalMenus: number;
}

// Fetch all menus with pagination and search functionality
// export const getMenus = async (
//   page: number = 1,
//   searchValue: string = '',
//   searchField: string = 'foodName'
// ): Promise<GetMenusResponse> => {
//   let url = `/menus?page=${page}`;

//   if (searchValue) {
//     url += `&${searchField}=${encodeURIComponent(searchValue)}`;
//   }

//   const response = await axiosInstance.get<{
//     data: { menus: MenuItem[]; totalPages: number; totalMenus: number; currentPage: number };
//   }>(url);

//   return {
//     menus: response.data.data.menus,
//     totalPages: response.data.data.totalPages,
//     currentPage: response.data.data.currentPage,
//     totalMenus: response.data.data.totalMenus,
//   };
// };

export const getMenus = async (
  page: number = 1,
  searchValue: string = '',
  searchField: string = 'foodName',
  branchIds?: string[] | string // Accept branchIds or single branchId
): Promise<GetMenusResponse> => {
  let url = `/menus?page=${page}`;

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
    data: { menus: MenuItem[]; totalPages: number; totalMenus: number; currentPage: number };
  }>(url);

  return {
    menus: response.data.data.menus,
    totalPages: response.data.data.totalPages,
    currentPage: response.data.data.currentPage,
    totalMenus: response.data.data.totalMenus,
  };
};


// Fetch a menu by its ID
export const getMenuById = async (id: string): Promise<MenuItem | null> => {
  try {
    const response = await axiosInstance.get<{ data: MenuItem }>(`/menu/${id}`);
    return response.data.data;
  } catch (error) {
    console.error('Error fetching menu:', error);
    return null;
  }
};

//Add a new menu item
export const addMenu = async (
  menu: Omit<MenuItem, '_id' | 'createdAt' | 'updatedAt' | '__v'>
): Promise<any> => {
  const response = await axiosInstance.post('/menu', menu);
  return response;
};


// Update an existing menu item by its ID
export const updateMenu = async (
  id: string,
  menu: Partial<Omit<MenuItem, '_id' | 'createdAt' | 'updatedAt' | '__v'>>
): Promise<any> => {
  const response = await axiosInstance.patch(`/menu/${id}`, menu);
  return response;
};

// Delete a menu item by its ID
export const deleteMenu = async (id: string): Promise<any> => {
  const response = await axiosInstance.delete(`/menu/${id}`);
  return response;
};


// Fetch menu tags constants
export const getMenuTagsConstants = async (): Promise<MenuTagsConstantsResponse> => {
  const response = await axiosInstance.get<{ data: MenuTagsConstantsResponse }>('/menu-tags');
  return response.data.data;
};
