import axiosInstance from '@/lib/axiosAuth';
import { MenuCategory, DeleteResponse } from '@/types'; // Import MenuCategory from your types
// import { toast } from 'react-toastify';

export interface GetMenuCategoriesResponse {
  categories: MenuCategory[];
  totalPages: number;
  totalCategories: number;
  currentPage: number;
}

// Fetch all menu categories with pagination and search
export const getMenuCategories = async (
  page: number = 1,
  searchValue: string = '',
  searchField: string = 'categoryName' // Adjust based on the search field you need
): Promise<GetMenuCategoriesResponse> => {
  let url = `/menu-categories?page=${page}`;

  if (searchValue) {
    url += `&${searchField}=${encodeURIComponent(searchValue)}`;
  }

  const response = await axiosInstance.get<{
    data: {
      categories: MenuCategory[];
      totalPages: number;
      totalCategories: number;
      currentPage: number;
    };
  }>(url);

  // Check if the data exists
  if (!response.data || !response.data.data) {
    throw new Error('Invalid API response structure');
  }

  return {
    categories: response.data.data.categories,
    totalPages: response.data.data.totalPages,
    totalCategories: response.data.data.totalCategories,
    currentPage: response.data.data.currentPage,
  };
};

// Fetch a single menu category by its ID
export const getMenuCategoryById = async (
  id: string
): Promise<MenuCategory | null> => {
  try {
    const response = await axiosInstance.get<{ data: MenuCategory }>(
      `/menu-categories/${id}`
    );
    return response.data.data;
  } catch (error) {
    console.error('Error fetching menu category:', error);
    return null;
  }
};

// Update an existing menu category
export const updateMenuCategory = async (
  id: string,
  menuCategory: Partial<Omit<MenuCategory, '_id' | 'createdAt' | 'updatedAt'>>
): Promise<any> => {
  try {
    const response = await axiosInstance.patch(
      `/menu-categories/${id}`,
      menuCategory
    );
    // toast.success(response.data.message);
    return response;
  } catch (error: any) {
    // toast.error(error.response?.data?.message);
    throw error;
  }
};

// Add a new menu category
export const addMenuCategory = async (
  menuCategory: Omit<MenuCategory, '_id' | 'createdAt' | 'updatedAt'>
): Promise<any> => {
  try {
    const response = await axiosInstance.post('/menu-categories', menuCategory);
    // toast.success(response.data.message);
    return response;
  } catch (error: any) {
    // toast.error(error.response?.data?.message);
    throw error;
  }
};

// Delete a menu category by its ID
export const deleteMenuCategory = async (
  categoryId: string
): Promise<DeleteResponse> => {
  try {
    const response = await axiosInstance.delete<DeleteResponse>(
      `/menu-categories/${categoryId}`
    );
    // toast.success(response.data.message);
    return response.data;
  } catch (error: any) {
    // toast.error(error.response?.data?.message);
    throw error;
  }
};
