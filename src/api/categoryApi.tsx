import axiosInstance from "@/lib/axiosAuth";
import { MenuCategory } from "@/types";
// import { toast } from "react-toastify";

export interface GetMenuCategoriesResponse {
  menuCategories: MenuCategory[];
  totalPages: number;
  currentPages: number;
  totalMenuCategories: number;
}

// Fetch all menu categories with pagination and search functionality
export const getAllMenuCategories = async (
  page: number = 1,
  searchValue: string = "",
  searchField: string = "categoryName",
  branchId?: string[] | string
): Promise<GetMenuCategoriesResponse> => {
  let url = `/menu-categories?page=${page}`;

   // If branchId is provided, append it to the URL
  //  if (branchId) {
  //   url += `&branchId=${branchId}`;
  // }
  if (branchId) {
    // Handle multiple branch IDs by passing them as repeated query params
    if (Array.isArray(branchId)) {
      branchId.forEach((branchId) => {
        url += `&branchId=${branchId}`;
      });
    } else {
      url += `&branchId=${branchId}`;
    }
  }

  if (searchValue) {
    url += `&${searchField}=${encodeURIComponent(searchValue)}`;
  }
  const response = await axiosInstance.get<{
    data: {
      menucategories: MenuCategory[];
      totalPages: number;
      totalMenuCategories: number;
      currentPage: number;
    };
  }>(url);

  return {
    menuCategories: response.data.data.menucategories,
    totalPages: response.data.data.totalPages,
    currentPages: response.data.data.currentPage,
    totalMenuCategories: response.data.data.totalMenuCategories,
  };
};

// Fetch a specific menu category by its ID
export const getMenuCategoryById = async (
  id: string
): Promise<MenuCategory | null> => {
  try {
    const response = await axiosInstance.get<{ data: MenuCategory }>(
      `/menu-categories/${id}`
    );
    return response.data.data;
  } catch (error) {
    console.error("Error fetching menu category:", error);
    return null;
  }
};

// Update an existing menu category
export const updateMenuCategory = async (
  id: string,
  menuCategory: Partial<
    Omit<MenuCategory, "_id" | "createdAt" | "updatedAt" | "__v">
  >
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

// Add a menu category
export const addMenuCategory = async (
  menuCategory: Omit<MenuCategory, "_id" | "createdAt" | "updatedAt" | "__v">
): Promise<any> => {
  try {
    const response = await axiosInstance.post("/menu-categories", menuCategory);
    // toast.success(response.data.message);
    return response;
  } catch (error: any) {
    // toast.error(error.response?.data?.message);
    throw error;
  }
};

// Delete a menu category
export const deleteMenuCategory = async (id: string): Promise<any> => {
  try {
    const response = await axiosInstance.delete(`/menu-categories/${id}`);
    // toast.success(response.data.message);
    return response;
  } catch (error: any) {
    // toast.error(error.response?.data?.message);
    throw error;
  }
};
