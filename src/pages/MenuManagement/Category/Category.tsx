import { useEffect, useState, ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";
import DialogContainer from "@/components/userManagement/user/dialogContainer";
import Breadcrumbs from "@/components/breadcrumbs";
import InputField from "@/components/customComponents/InputFiled2";
import CustomButton from "@/components/buttons/CustomButton";
import {
  addMenuCategory,
  updateMenuCategory,
  getMenuCategoryById,
} from "@/api/menuCategoryApi";
import { MenuCategory } from "@/types";
import CustomLabel from "@/components/customComponents/CustomLabel";
import { Upload } from "lucide-react";
import { menuCategorySchema } from "@/validations/menuCategory.validation";
import CustomPuffLoader from "@/components/CustomPuffLoader";
import MultiSelectDropdown from "@/components/customComponents/MultiSelectDropdown";
import axios from "axios";

interface MenuCategoryProps {
  id?: string;
  onClose?: () => void;
  action?: "view" | "edit";
  fetchCategories?: () => void;
}

const MenuCategoryComponent = ({
  id,
  onClose,
  action,
  fetchCategories,
}: MenuCategoryProps) => {
  const navigate = useNavigate();

  const initialMenuCategoryState = {
    categoryId: "",
    categoryName: "",
    menuCategoryImage: "",
    description: "",
    menuCategoryIcon: "",
    branch: [] as { _id: string; name: string }[],
    branchId: [] as { _id: string; branchName: string }[],
    foodName: "",
    fileUpload: "",
    imageUrl: "",
  };

  const [menuCategory, setMenuCategory] = useState<
    Omit<MenuCategory, "_id" | "createdAt" | "updatedAt" | "__v">
  >(initialMenuCategoryState);
  const [branches, setBranches] = useState<any[]>([]);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const isViewMode = action === "view";
  const isEditMode = action === "edit";

  function handleClose() {
    navigate("/category");
  }

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "xtypbke7");

      try {
        const response = await fetch(import.meta.env.VITE_APP_CLOUDINARY_API, {
          method: "POST",
          body: formData,
        });

        const data = await response.json();
        const { secure_url } = data;

        setMenuCategory((prev) => ({
          ...prev,
          menuCategoryImage: secure_url,
        }));
      } catch (error) {
        console.error("Error uploading menu category image:", error);
      }
    }
  };

  const handleIconFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "xtypbke7");

      try {
        const response = await fetch(import.meta.env.VITE_APP_CLOUDINARY_API, {
          method: "POST",
          body: formData,
        });

        const data = await response.json();
        const { secure_url } = data;

        setMenuCategory((prev) => ({
          ...prev,
          menuCategoryIcon: secure_url,
        }));
      } catch (error) {
        console.error("Error uploading menu category icon:", error);
      }
    }
  };

  const handleBranchChange = (
    selectedBranches: { _id: string; name: string }[]
  ) => {
    const validBranches = selectedBranches.filter(
      (branch) => branch._id && branch.name
    );

    setMenuCategory((prevMenuCategory) => ({
      ...prevMenuCategory,
      branch: validBranches,
    }));
  };

  // const handleBranchChange = (
  //   selectedBranches: { _id: string; name: string }[]
  // ) => {
  //   // Check if in edit mode
  //   if (isEditMode) {
  //     if (selectedBranches.length > 1) {
  //       //alert('You can only select one branch in edit mode.'); // Show an error or handle it as needed
  //       return;
  //     }
  //   }
  
  //   // Filter valid branches
  //   const validBranches = selectedBranches.filter(
  //     (branch) => branch._id && branch.name
  //   );
  
  //   // Update state
  //   setMenuCategory((prevMenuCategory) => ({
  //     ...prevMenuCategory,
  //     branch: validBranches,
  //   }));
  // };
  

  useEffect(() => {
    const storedBranches = sessionStorage.getItem("branches");
    if (storedBranches) {
      const parsedBranches = JSON.parse(storedBranches);
      setBranches(parsedBranches);
      console.log("Branches from sessionStorage:", parsedBranches);
    }
  }, []);

  useEffect(() => {
    if (id && (isEditMode || isViewMode)) {
      const fetchMenuCategory = async () => {
        try {
          const categoryData = await getMenuCategoryById(id);
          console.log("Full Category Data:", categoryData);

          if (categoryData) {
            const storedBranches = sessionStorage.getItem("branches");
            const parsedBranches = storedBranches
              ? JSON.parse(storedBranches)
              : [];

            console.log("Parsed Branches from sessionStorage:", parsedBranches);

            const branchIds = Array.isArray(categoryData.branchId)
              ? categoryData.branchId
              : [categoryData.branchId];

            const updatedBranches = branchIds.map((branchId: any) => {
              const matchingBranch = parsedBranches.find(
                (branch: { _id: string; name: string }) =>
                  branch._id === branchId._id
              );

              return matchingBranch
                ? { _id: matchingBranch._id, name: matchingBranch.name }
                : {
                    _id: branchId._id,
                    name: branchId.branchName || "Unknown Branch",
                  };
            });

            console.log("Updated Branches for Category:", updatedBranches);

            setMenuCategory({
              ...categoryData,
              branch: updatedBranches,
              menuCategoryIcon: Array.isArray(categoryData.menuCategoryIcon)
                ? categoryData.menuCategoryIcon[0] || ""
                : categoryData.menuCategoryIcon || "",
            });
          }
        } catch (error) {
          console.error("Error fetching menu category:", error);
        }
      };

      fetchMenuCategory();
    }
  }, [id, isEditMode, isViewMode]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (isViewMode) return;
    setMenuCategory({
      ...menuCategory,
      [e.target.id]: e.target.value,
    });
    setErrors((prev) => ({ ...prev, [e.target.id]: "" }));
  };

  const validateMenuCategory = (payload: unknown) => {
    console.log("Validating Menu Category Payload:", payload);
    const result = menuCategorySchema.safeParse(payload);
    if (!result.success) {
      const newErrors = result.error.errors.reduce((acc, curr) => {
        acc[curr.path[0]] = curr.message;
        console.log("Validation Error:", acc);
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

  const handleSaveClick = async () => {
    try {
      // Transform branch data
      let transformedBranchId: string[] = [];

      if (Array.isArray(menuCategory.branch)) {
        transformedBranchId = menuCategory.branch.map((branch) => branch._id);
      }

      const payload = {
        ...menuCategory,
        categoryName: menuCategory.categoryName,
        menuCategoryImage: menuCategory.menuCategoryImage,
        menuCategoryIcon: menuCategory.menuCategoryIcon,
        branchId: transformedBranchId,
      };

      console.log("Menu Category Payload to send:", payload);

      if (!validateMenuCategory(payload)) return;

      let response;
      if (isEditMode && id) {
        console.log("Updating Menu Category:", payload);
        response = await updateMenuCategory(id, payload as any);
      } else {
        console.log("Adding new Menu Category:", payload);
        response = await addMenuCategory(payload as any);
        setMenuCategory(initialMenuCategoryState);
      }

      console.log("Response:", response);

      if (fetchCategories) {
        console.log("Calling fetchCategories...");
        fetchCategories();
      } else {
        console.error("fetchCategories is not defined");
      }

      if (onClose) {
        onClose();
      }

      navigate("/category");
    } catch (error: any) {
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

  return (
    <div>
      <DialogContainer
        open={true}
        onOpenChange={onClose}
        onClose={handleClose}
        title={
          <Breadcrumbs
            textColor="popupTitle"
            items={[
              { label: "Menu Management", href: "/menu" },
              // { label: "Category (Add/Edit/View)", href: "/category" },
              { label: "Category", href: "/category" },
              {
                label: isEditMode ? "Edit" : isViewMode ? "View" : "Add",
                href: "",
                isCurrent: true,
              },
            ]}
          />
        }
        footerButtons={
          !isViewMode && (
            <>
              <CustomButton name="cancel" color="[#111827]" onClick={onClose} />
              <CustomButton
                name={isEditMode ? "Update" : "Save"}
                color="[#C3375F]"
                onClick={handleSaveClick}
              />
            </>
          )
        }
        headerClassName="bg-black p-4 text-white"
      >
        <CustomPuffLoader />
        <div className="flex flex-col gap-6">
          <div className="flex flex-col space-y-2">
            <div className="grid grid-cols-2 gap-5">
              {isViewMode ? (
                <InputField
                  id="branch"
                  label="Branch"
                  value={
                    menuCategory.branch && menuCategory.branch.length > 0
                      ? menuCategory.branch
                          .map((branch) => branch.name)
                          .join(", ")
                      : "No branch selected"
                  }
                  onChange={() => {}} // No change handling in view mode
                  disabled={true} // Disable input for view mode
                  placeholder="Branch"
                />
              ) : (
                <MultiSelectDropdown
                  label="Branch"
                  options={branches.map((branch) => ({
                    _id: branch._id,
                    name: branch.name,
                  }))}
                  selectedValues={menuCategory.branch}
                  onValueChange={handleBranchChange}
                  placeholder="Select Branches"
                  error={errors.branchId}
                />
              )}
              <InputField
                id="categoryName"
                label="Food Category"
                value={menuCategory.categoryName}
                onChange={handleInputChange}
                error={errors.categoryName}
                placeholder="Enter Food Category"
                disabled={isViewMode}
              />
            </div>
          </div>
          <InputField
            id="description"
            label="Description"
            value={menuCategory.description}
            onChange={handleInputChange}
            placeholder="Enter Menu Category Description"
            error={errors.description}
            disabled={isViewMode}
          />
          {/* <div className="relative flex flex-col w-full space-y-1">
            <CustomLabel
              name="Menu Category Image"
              htmlFor="menuImage"
              textSizeClass="text-sm"
            />
            <div className="relative flex items-center justify-center">
              {menuCategory.menuCategoryImage ? (
                <img
                  src={menuCategory.menuCategoryImage}
                  alt="Menu Category Image"
                  className="object-cover w-full h-20 border rounded-lg"
                />
              ) : (
                <label
                  htmlFor="menuImage"
                  className="flex items-center justify-center w-full h-20 border rounded-lg cursor-pointer border-placeholderColor text-secondary"
                >
                  <div className="flex flex-col items-center justify-center">
                    <Upload className="mb-3 text-3xl" />
                    <span className="text-xs">Upload Image</span>
                  </div>
                </label>
              )}
              <input
                id="menuImage"
                type="file"
                onChange={handleFileChange}
                className="absolute inset-0 opacity-0 cursor-pointer"
                disabled={isViewMode}
              />
            </div>
            {errors.menuCategoryImage && (
              <p className="mt-1 text-xs text-red-500 font-inter">
                {errors.menuCategoryImage}
              </p>
            )}
          </div> */}

          {/* <div className="relative flex flex-col w-full space-y-1">
            <CustomLabel
              name="Menu Category Icon"
              htmlFor="iconUpload"
              textSizeClass="text-sm"
            />
            <div className="relative flex items-center justify-center">
              {menuCategory.menuCategoryIcon ? (
                <img
                  src={menuCategory.menuCategoryIcon}
                  alt="Menu Category Icon"
                  className="object-cover w-full h-20 border rounded-lg"
                />
              ) : (
                <label
                  htmlFor="iconUpload"
                  className="flex items-center justify-center w-full h-20 border rounded-lg cursor-pointer border-placeholderColor text-secondary"
                >
                  <div className="flex flex-col items-center justify-center">
                    <Upload className="mb-3 text-3xl" />
                    <span className="text-xs">Upload Icon</span>
                  </div>
                </label>
              )}
              <input
                id="iconUpload"
                type="file"
                onChange={handleIconFileChange}
                className="absolute inset-0 opacity-0 cursor-pointer"
                disabled={isViewMode}
              />
            </div>
            {errors.menuCategoryIcon && (
              <p className="mt-1 text-xs text-red-500 font-inter">{errors.menuCategoryIcon}</p>
            )}
          </div> */}
          <div className="flex gap-6">
            <div className="relative flex flex-col w-full space-y-1">
              <CustomLabel
                name="Menu Category Image"
                htmlFor="menuCategoryImage"
                textSizeClass="text-sm"
              />
              <div className="relative w-full h-40 rounded-lg group border-placeholderColor">
                {menuCategory.menuCategoryImage ? (
                  <img
                    src={menuCategory.menuCategoryImage}
                    alt="Menu Category Image"
                    className="object-contain w-full h-40 border rounded-lg"
                  />
                ) : (
                  <div className="flex items-center justify-center w-full h-40 text-sm text-gray-500 border rounded-lg font-inter">
                    {isViewMode ? 'No image available' : ''}
                  </div>
                )}
                {!isViewMode && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-300 bg-opacity-50 rounded-lg opacity-50 group-hover:opacity-100">
                    <label
                      htmlFor="menuCategoryImage"
                      className="flex items-center justify-center w-full h-40 border rounded-lg cursor-pointer border-placeholderColor text-secondary"
                    >
                      <div className="flex flex-col items-center justify-center">
                        <Upload className="mb-3 text-3xl" />
                        <span className="text-sm font-inter">Upload Image</span>
                      </div>
                      <input
                        id="menuCategoryImage"
                        type="file"
                        accept="image/png, image/jpeg"
                        onChange={handleFileChange}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                    </label>
                  </div>
                )}
                {errors.menuCategoryImage && (
                  <p className="mt-2 text-xs text-red-500 font-inter">
                    {errors.menuCategoryImage}
                  </p>
                )}
              </div>
            </div>

            <div className="relative flex flex-col w-full space-y-1">
              <CustomLabel
                name="Menu Category Icon"
                htmlFor="iconUpload"
                textSizeClass="text-sm"
              />
              <div className="relative w-full h-40 rounded-lg group border-placeholderColor">
                {menuCategory.menuCategoryIcon ? (
                  <img
                    src={menuCategory.menuCategoryIcon}
                    alt="Menu Category Icon"
                    className="object-contain w-full h-40 border rounded-lg"
                  />
                ) : (
                  <div className="flex items-center justify-center w-full h-40 text-sm text-gray-500 border rounded-lg font-inter">
                    {isViewMode ? 'No icon available' : ''}
                  </div>
                )}
                {!isViewMode && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-300 rounded-lg opacity-50 bg-opuacity-50 group-hover:opacity-100">
                    <label
                      htmlFor="iconUpload"
                      className="flex items-center justify-center w-full h-40 border rounded-lg cursor-pointer border-placeholderColor text-secondary"
                    >
                      <div className="flex flex-col items-center justify-center">
                        <Upload className="mb-3 text-3xl " />
                        <span className="text-sm font-inter">Upload Image</span>
                      </div>
                      <input
                        id="iconUpload"
                        type="file"
                        accept="image/png, image/jpeg"
                        onChange={handleIconFileChange}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                    </label>
                  </div>
                )}
                {errors.menuCategoryIcon && (
                  <p className="mt-2 text-xs text-red-500 font-inter">
                    {errors.menuCategoryIcon}
                  </p>
                )}
              </div>
            </div>
            </div>
        </div>
      </DialogContainer>
    </div>
  );
};

export default MenuCategoryComponent;
