import { useEffect, useState, ChangeEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Breadcrumbs from "@/components/breadcrumbs";
import InputField from "@/components/customComponents/InputFiled2";
import InputField3 from "@/components/customComponents/InputField3";
import CustomButton from "@/components/buttons/CustomButton";
import JoditEditor from "jodit-react";
import parse from "html-react-parser";
import UploadImage from "@/components/UploadImage";
import CustomLabel from "@/components/customComponents/CustomLabel";
import SearchableDropdown from "@/components/customComponents/SearchableDropdown";
import { menuSchema } from "@/validations/menuManagement.validation";
import { MenuItem } from "@/types";
import {
  getMenuById,
  addMenu,
  updateMenu,
  getMenuTagsConstants,
} from "@/api/menuApi";
import { getAllMenuCategories } from "@/api/categoryApi";
import { MenuCategory } from "@/types";
import axios from "axios";
import MultiSelectDropdown from "@/components/customComponents/MultiSelectDropdown";

const showInMenu = ["True", "False"];

interface MenuProps {
  onClose?: () => void;
  action?: "view" | "edit";
  fetchMenus?: () => void;
}

const Menu = ({ onClose, action, fetchMenus }: MenuProps) => {
  const { id } = useParams<{ id: string }>();

  const navigate = useNavigate();

  const initialMenuItemState = {
    foodCode: "",
    menuId: "",
    foodName: "",
    category: "",
    mainImage: "",
    subImages: [] as string[],
    menuType: "",
    showInMenu: false,
    price: "",
    discount: 0,
    ingredients: "",
    description: "",
    branch: [] as { _id: string; name: string }[],
    branchId: [] as { _id: string; branchName: string }[],
  };

  const [menuItem, setMenuItem] =
    useState<Omit<MenuItem, "_id" | "createdAt" | "updatedAt" | "__v">>(
      initialMenuItemState
    );

  const [branches, setBranches] = useState<any[]>([]);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [categories, setCategories] = useState<MenuCategory[]>([]);
  const [ingredientsContent, setIngredientsContent] = useState("");
  const [menuTypes, setMenuTypes] = useState<string[]>([]);
  const [_, setDescriptionContent] = useState("");

  const isViewMode = action === "view";
  const isEditMode = action === "edit";

  useEffect(() => {
    const storedBranches = sessionStorage.getItem("branches");
    if (storedBranches) {
      const parsedBranches = JSON.parse(storedBranches);
      setBranches(parsedBranches);
      console.log("Branches from sessionStorage:", parsedBranches);
    }
  }, []);

  // useEffect(() => {
  //   const fetchMenuItem = async () => {
  //     if (id && branches.length > 0) {
  //       try {
  //         const data = await getMenuById(id);
  //         if (!data) {
  //           console.error("Menu item not found");
  //           return;
  //         }
  //         const updatedBranches = Array.isArray(data.branchId)
  //           ? data.branchId.map((branchIdObj) => {
  //               const branch = branches.find((b) => b._id === branchIdObj._id);
  //               return branch
  //                 ? { _id: branch._id, name: branch.name }
  //                 : { _id: branchIdObj._id, name: branchIdObj.branchName };
  //             })
  //           : (() => {
  //               const branchIdObj = data.branchId as {
  //                 _id: string;
  //                 branchName: string;
  //               };
  //               const branch = branches.find((b) => b._id === branchIdObj._id);
  //               return branch
  //                 ? { _id: branch._id, name: branch.name }
  //                 : { _id: branchIdObj._id, name: branchIdObj.branchName };
  //             })();

  //         setMenuItem({
  //           ...data,
  //           branch: Array.isArray(updatedBranches)
  //             ? updatedBranches
  //             : updatedBranches
  //             ? [updatedBranches]
  //             : [],
  //         });

  //         setIngredientsContent(data.ingredients || "");
  //         setDescriptionContent(data.description || "");
  //       } catch (error) {
  //         console.error("Error fetching menu item:", error);
  //       }
  //     }
  //   };

  //   fetchMenuItem();
  // }, [id, branches]);

  // useEffect(() => {
  //   const fetchMenuItem = async () => {
  //     if (id && branches.length > 0) {
  //       try {
  //         const data = await getMenuById(id);
  //         if (!data) {
  //           console.error("Menu item not found");
  //           return;
  //         }

  //         // Handle branchId: check if it's an array or a single object
  //         const updatedBranches = Array.isArray(data.branchId)
  //           ? data.branchId.map((branchIdObj) => {
  //               const branch = branches.find((b) => b._id === branchIdObj._id);
  //               return branch
  //                 ? { _id: branch._id, name: branch.name }
  //                 : { _id: branchIdObj._id, name: branchIdObj.branchName };
  //             })
  //           : (() => {
  //               // If it's a single object, handle it separately
  //               const branchIdObj = data.branchId as { _id: string; branchName: string };
  //               const branch = branches.find((b) => b._id === branchIdObj._id);
  //               return branch
  //                 ? { _id: branch._id, name: branch.name }
  //                 : { _id: branchIdObj._id, name: branchIdObj.branchName };
  //             })();

  //         // Ensure branch is always an array (for consistency in the state)
  //         setMenuItem({
  //           ...data,
  //           branch: Array.isArray(updatedBranches) ? updatedBranches : [updatedBranches],
  //         });

  //         setIngredientsContent(data.ingredients || "");
  //         setDescriptionContent(data.description || "");

  //         // Fetch categories for the selected branches
  //         const branchIds = Array.isArray(updatedBranches)
  //           ? updatedBranches.map((branch) => branch._id)
  //           : [updatedBranches._id]; // Ensure we have an array of IDs for fetch
  //         fetchCategoriesForBranches(branchIds); // Fetch categories based on selected branches
  //       } catch (error) {
  //         console.error("Error fetching menu item:", error);
  //       }
  //     }
  //   };

  //   if (isEditMode) {
  //     fetchMenuItem();
  //   }
  // }, [id, branches, isEditMode]); // Add `isEditMode` to dependencies

  useEffect(() => {
    const fetchMenuItem = async () => {
      if (id && branches.length > 0) {
        try {
          const data = await getMenuById(id);
          if (!data) {
            console.error("Menu item not found");
            return;
          }

          // Ensure updatedBranches is always an array
          const updatedBranches = Array.isArray(data.branchId)
            ? data.branchId.map((branchIdObj) => {
                const branch = branches.find((b) => b._id === branchIdObj._id);
                return branch
                  ? { _id: branch._id, name: branch.name }
                  : { _id: branchIdObj._id, name: branchIdObj.branchName };
              })
            : [data.branchId].map((branchIdObj) => {
                const branch = branches.find((b) => b._id === branchIdObj._id);
                return branch
                  ? { _id: branch._id, name: branch.name }
                  : { _id: branchIdObj._id, name: branchIdObj.branchName };
              });

          // Set menu item with updated branch information
          setMenuItem({
            ...data,
            branch: updatedBranches, // Now updatedBranches is always an array
          });

          setIngredientsContent(data.ingredients || "");
          setDescriptionContent(data.description || "");

          // Fetch categories based on the branches of this menu item
          const branchIds = updatedBranches.map((branch) => branch._id);
          fetchCategoriesForBranches(branchIds);
        } catch (error) {
          console.error("Error fetching menu item:", error);
        }
      }
    };

    fetchMenuItem();
  }, [id, branches]);

  const fetchMenuTags = async () => {
    try {
      const menuTagConstants = await getMenuTagsConstants();
      setMenuTypes(Object.values(menuTagConstants));
    } catch (error) {
      console.error("Error fetching menu tags:", error);
    }
  };

  useEffect(() => {
    fetchMenuTags();
  }, []);

  // Function to fetch categories for multiple branches and find common categories
  const fetchCategoriesForBranches = async (branchIds: string[]) => {
    try {
      const allBranchCategories: MenuCategory[][] = [];

      for (const branchId of branchIds) {
        const { menuCategories } = await getAllMenuCategories(
          1,
          "",
          "categoryId",
          branchId
        );
        console.log(
          "🚀 ~ fetchCategoriesForBranches ~ menuCategories:",
          menuCategories
        );
        allBranchCategories.push(menuCategories);
      }

      const commonCategories = allBranchCategories.reduce(
        (common, categories) => {
          return common.filter((cat) =>
            categories.some((c) => c.categoryName === cat.categoryName)
          );
        },
        allBranchCategories[0] || []
      );
      console.log(
        "🚀 ~ fetchCategoriesForBranches ~ commonCategories:",
        commonCategories
      );

      setCategories(commonCategories); // Update state with common categories
    } catch (error) {
      console.error("Error fetching categories for branches:", error);
    }
  };

  // Update handleBranchChange to fetch categories for multiple branches
  const handleBranchChange = (
    selectedBranches: { _id: string; name: string }[]
  ) => {
    const validBranches = selectedBranches.filter(
      (branch) => branch._id && branch.name
    );

    setMenuItem((prevMenuItem) => ({
      ...prevMenuItem,
      branch: validBranches,
    }));

    if (validBranches.length > 0) {
      const branchIds = validBranches.map((branch) => branch._id);
      fetchCategoriesForBranches(branchIds); // Fetch categories based on selected branches
    } else {
      setCategories([]); // Clear categories if no branches are selected
    }
  };

  const fetchCategories = async (branchId?: string) => {
    console.log("Fetching categories");
    try {
      const { menuCategories } = await getAllMenuCategories(
        1,
        "",
        "categoryId",
        branchId
      );
      setCategories(menuCategories);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  useEffect(() => {
    if (branches.length > 0) {
      const selectedBranchId = branches[0]._id;
      fetchCategories(selectedBranchId);
    }
  }, [branches]);

  function handleClose() {
    navigate("/menu");
  }

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (isViewMode) return;
    setMenuItem({ ...menuItem, [e.target.id]: e.target.value });
    setErrors((prev) => ({ ...prev, [e.target.id]: "" }));
  };

  const handleCategoryChange = (categoryId: string) => {
    if (isViewMode) return;

    setMenuItem({ ...menuItem, category: categoryId });
    setErrors((prev) => ({ ...prev, category: "" }));
  };
  // const handleCategoryChange = (selectedCategoryId: string) => {
  //   const selectedCategory = categories.find(
  //     (category) => category._id === selectedCategoryId
  //   );
  //   if (selectedCategory) {
  //     setMenuItem({
  //       ...menuItem,
  //       category: selectedCategory, // Set the full category object or just the category ID
  //     });
  //   }
  // };

  const handleMenuTypeChange = (menuType: string) => {
    if (isViewMode) return;
    if (menuItem.menuType !== menuType) {
      setMenuItem((prevMenuItem) => ({
        ...prevMenuItem,
        menuType,
      }));

      setErrors((prevErrors) => ({
        ...prevErrors,
        menuType: "",
      }));
    }
  };

  const handleShowMenuChange = (showInMenu: string) => {
    if (isViewMode) return;

    const booleanValue = showInMenu === "True";
    setMenuItem({ ...menuItem, showInMenu: booleanValue });
    setErrors((prev) => ({ ...prev, showInMenu: "" }));
  };

  const handleFileChange = async (
    e: ChangeEvent<HTMLInputElement>,
    isMainImage: boolean
  ) => {
    if (isViewMode) return;

    const file = e.target.files?.[0];
    if (file) {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "xtypbke7");

      try {
        // Upload the image to Cloudinary
        const response = await axios.post(
          import.meta.env.VITE_APP_CLOUDINARY_API,
          formData
        );

        const { secure_url } = response.data;

        // Update state with the Cloudinary URL for persistence (no blob URL)
        setMenuItem((prevMenuItem) => ({
          ...prevMenuItem,
          mainImage: isMainImage ? secure_url : prevMenuItem.mainImage,
          subImages: isMainImage
            ? prevMenuItem.subImages
            : [...prevMenuItem.subImages, secure_url].slice(0, 5),
        }));
      } catch (error) {
        console.error("Error uploading image:", error);
      }
    }

    e.target.value = "";
  };

  const handleRemoveImage = (index: number, isMainImage: boolean) => {
    if (isViewMode) return;

    setMenuItem((prevMenuItem) => ({
      ...prevMenuItem,
      mainImage: isMainImage ? "" : prevMenuItem.mainImage,
      subImages: isMainImage
        ? prevMenuItem.subImages
        : prevMenuItem.subImages.filter((_, i) => i !== index),
    }));
  };

  const validate = (payload: unknown) => {
    console.log("This is Menu Item: ", payload);
    const result = menuSchema.safeParse(payload);
    if (!result.success) {
      const newErrors = result.error.errors.reduce((acc, curr) => {
        acc[curr.path[0]] = curr.message;
        console.log("Validation Error: ", acc);
        return acc;
      }, {} as { [key: string]: string });
      setErrors(newErrors);
      console.log("Errors found:", newErrors);
      return false;
    }

    setErrors({});
    console.log("Validation succeeded.");
    return true;
  };

  // Utility function to strip HTML tags
  const stripHtml = (html: string): string => {
    if (!html) return "";
    const doc = new DOMParser().parseFromString(html, "text/html");
    return doc.body.textContent || "";
  };

  const handleSaveClick = async () => {
    try {
      let transformedBranchId: string[] = [];

      if (Array.isArray(menuItem.branch)) {
        transformedBranchId = menuItem.branch.map((branch) => branch._id); // Extract _id from branch array
      }
      const payload = {
        ...menuItem,
        foodCode: menuItem.foodCode,
        ingredients: ingredientsContent,
        description: stripHtml(menuItem.description),
        price: String(menuItem.price),
        discount: Number(menuItem.discount),
        showInMenu:
          typeof menuItem.showInMenu === "string"
            ? (menuItem.showInMenu as string).toLowerCase() === "true"
            : !!menuItem.showInMenu,

        mainImage: menuItem.mainImage,
        subImages: Array.isArray(menuItem.subImages)
          ? menuItem.subImages.slice(0, 5)
          : [],
        category:
          typeof menuItem.category === "object"
            ? menuItem.category._id
            : menuItem.category,
        menuType: menuItem.menuType,
        branchId: transformedBranchId,
      };

      console.log("Payload to send:", payload);

      if (isEditMode && id) {
        if (!validate(payload)) return;
        console.log("Updating Menu Item:", payload);
        await updateMenu(id, payload as any);
      } else {
        if (!validate(payload)) return;
        console.log("Adding new Menu Item:", payload);
        await addMenu(payload as any);
        setMenuItem(initialMenuItemState);
      }

      if (fetchMenus) {
        console.log("fetchMenus function:", fetchMenus);
        fetchMenus();
      }

      if (onClose) {
        onClose();
      }

      navigate("/menu", { replace: true });
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        if (error.response) {
          console.error("Error Response:", error.response);
          console.error("Error Data:", error.response.data);
        } else {
          console.error("Axios Error without response:", error.message);
        }
      } else {
        console.error("An unexpected error occurred:", error);
      }
    }
  };
  console.log("menuItem.category:", menuItem.category);

  return (
    <div>
      <div className="p-2">
        <Breadcrumbs
          items={[
            { label: "Menu Management", href: "/menu" },
            { label: "Menu", href: "/menu" },
            {
              label: isEditMode ? "Edit" : isViewMode ? "View" : "Add",
              href: "",
              isCurrent: true,
            },
          ]}
        />
        <div className="grid gap-6 mt-5 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          <div className="flex flex-col space-y-2">
            {isViewMode ? (
              <InputField
                id="branch"
                label="Branch"
                value={
                  menuItem.branch && menuItem.branch.length > 0
                    ? menuItem.branch.map((branch) => branch.name).join(", ") // Display multiple branches as comma-separated values
                    : "No branch selected"
                }
                onChange={() => {}} // No change handling in view mode
                disabled={true} // Disable input for view mode
                placeholder="Branch"
                error={errors.branch}
              />
            ) : (
              <MultiSelectDropdown
                label="Branch"
                options={branches.map((branch) => ({
                  _id: branch._id,
                  name: branch.name,
                }))}
                selectedValues={menuItem.branch}
                onValueChange={handleBranchChange}
                placeholder="Select Branches"
                error={errors.branchId}
              />
            )}
          </div>

          <InputField
            id="foodCode" 
            label="Food Code"
            value={menuItem.foodCode} // Bind value to foodCode
            onChange={handleInputChange}
            error={errors.foodCode} // Error handling for foodCode
            placeholder="Enter Food Code"
            disabled={isViewMode}
          />
          <InputField
            id="foodName"
            label="Food Name"
            value={menuItem.foodName}
            onChange={handleInputChange}
            error={errors.foodName}
            placeholder="Enter Food Name"
            disabled={isViewMode}
          />
          {/* <div className="flex flex-col w-full space-y-2">
            {isViewMode ? (
              <InputField
                id="category"
                label="Category"
                value={
                  typeof menuItem.category === "object"
                    ? menuItem.category.categoryName
                    : menuItem.category
                }
                onChange={handleInputChange}
                disabled={isViewMode}
                placeholder="Category"
                error={errors.category}
              />
            ) : (
              <SearchableDropdown
                label="Category"
                options={categories.map((category) => ({
                  _id: category._id,
                  categoryName: category.categoryName,
                }))}
                selectedValue={menuItem.category}
                onValueChange={handleCategoryChange}
                placeholder="Select a Category"
                error={errors.category}
              />
              //               <SearchableDropdown
              //   label="Category"
              //   options={categories.map((category) => ({
              //     _id: category._id,
              //     categoryName: category.categoryName,
              //   }))}
              //   selectedValue={typeof menuItem.category === 'object' ? menuItem.category._id : menuItem.category}  // Check if it's an object and access _id, else use the string
              //   onValueChange={handleCategoryChange}
              //   placeholder="Select a Category"
              //   error={errors.category}
              // />
            )}
          </div> */}
          <div className="flex flex-col w-full space-y-2">
            {isViewMode ? (
              <InputField
                id="category"
                label="Category"
                value={
                  typeof menuItem.category === "object"
                    ? menuItem.category.categoryName // Display category name if it's an object
                    : menuItem.category // Otherwise, display the category string
                }
                onChange={handleInputChange}
                disabled={isViewMode}
                placeholder="Category"
                error={errors.category}
              />
            ) : (
              <SearchableDropdown
                label="Category"
                options={categories.map((category) => ({
                  _id: category._id,
                  categoryName: category.categoryName,
                }))}
                selectedValue={
                  typeof menuItem.category === "object"
                    ? menuItem.category._id
                    : "" // Ensure selectedValue is the category ID (if category is an object)
                }
                onValueChange={(selectedCategoryId) =>
                  handleCategoryChange(selectedCategoryId)
                } // Pass category ID to handler
                placeholder="Select a Category"
                error={errors.category}
              />
            )}
          </div>

          <div className="flex flex-col w-full space-y-2">
            {isViewMode ? (
              <InputField
                id="menuType"
                label="Menu Tag Type"
                value={menuItem.menuType}
                onChange={handleInputChange}
                disabled={isViewMode}
                placeholder="Enter Menu Tag Type"
                error={errors.menuType}
              />
            ) : (
              <SearchableDropdown
                label="Menu Tag Type"
                options={menuTypes}
                selectedValue={menuItem.menuType}
                onValueChange={handleMenuTypeChange}
                placeholder="Select your Menu Tag Type"
                error={errors.menuType}
                disabled={isViewMode}
              />
            )}
          </div>

          <InputField
            id="price"
            label="Price"
            value={menuItem.price}
            onChange={handleInputChange}
            error={errors.price}
            placeholder="Enter your Price"
            disabled={isViewMode}
          />
          <InputField
            id="discount"
            label="Discount"
            value={menuItem.discount}
            onChange={handleInputChange}
            error={errors.discount}
            placeholder="Discount"
            disabled={isViewMode}
          />
          <SearchableDropdown
            label="Show in Menu"
            options={showInMenu}
            selectedValue={menuItem.showInMenu ? "True" : "False"} // Convert boolean to string for display
            onValueChange={handleShowMenuChange}
            placeholder="Choose (True/False)"
            error={errors.showInMenu}
            disabled={isViewMode}
          />
        </div>

        <div className="grid grid-cols-2 gap-5 mt-6">
          <UploadImage
            htmlFor="mainImage"
            name="Main Image"
            mainImage={menuItem.mainImage}
            isViewMode={isViewMode}
            onFileChange={(e) => handleFileChange(e, true)}
            onRemoveImage={(index) => handleRemoveImage(index, true)}
            error={errors.mainImage}
          />
          <UploadImage
            htmlFor="subImages"
            name="Sub Images (Optional, Max 5)"
            images={menuItem.subImages}
            isViewMode={isViewMode}
            onFileChange={(e) => handleFileChange(e, false)}
            onRemoveImage={(index) => handleRemoveImage(index, false)}
          />
        </div>

        {/* Ingredients with rich text editor */}
        <div className="flex flex-col w-full mt-6 space-y-2">
          <CustomLabel htmlFor="ingredients" name="Ingredients" />
          {isViewMode ? (
            <div className="p-3 pl-8 border rounded-md border-placeholderColor">
              {/* Render the ingredients content in view mode */}
              {parse(menuItem.ingredients || "")}
            </div>
          ) : (
            <>
              <style>
                {`
          .jodit-add-new-line {
            display: none !important;
          }
          .jodit-placeholder {
            display: none !important;  /* Hide the placeholder text in edit mode */
          }
        `}
              </style>
              <JoditEditor
                value={ingredientsContent}
                onBlur={(newContent) => setIngredientsContent(newContent)}
                onChange={(newContent) => setIngredientsContent(newContent)}
              />
            </>
          )}
        </div>

        {/* Description with rich text editor */}
        <div className="flex flex-col w-full mt-6 space-y-2">
          {isViewMode && (
            <CustomLabel htmlFor="description" name="Description" />
          )}
          {isViewMode ? (
            <div className="p-3 pl-8 border rounded-md border-placeholderColor">
              {/* Render HTML content for view mode */}
              {parse(menuItem.description)}
            </div>
          ) : (
            <InputField3
              id="description"
              label="Description"
              value={menuItem.description} // Do not strip HTML when showing in the input
              onChange={handleInputChange}
              error={errors.description}
              placeholder="Enter Description"
              multiline={true}
            />
          )}
        </div>

        {isViewMode ? (
          <div className="flex justify-end gap-3 mt-5">
            <CustomButton name="back" color="[#111827]" onClick={handleClose} />
          </div>
        ) : (
          <div className="flex justify-end gap-3 mt-5">
            <CustomButton name="back" color="[#111827]" onClick={handleClose} />
            <CustomButton
              name={isEditMode ? "Update" : "Save"}
              color="[#C3375F]"
              onClick={handleSaveClick}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;
