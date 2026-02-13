import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import DialogContainer from "@/components/customComponents/dialogContainer";
import Breadcrumbs from "@/components/breadcrumbs";
import InputField from "@/components/customComponents/InputFiled2";
import CustomButton from "@/components/buttons/CustomButton";
import { Coupons } from "@/types";
import { addCoupon, getCouponById, updateCoupon } from "@/api/couponApi";
import { CouponSchema } from "@/validations/coupon.validation";
import MultiSelectDropdown from "@/components/customComponents/MultiSelectDropdown";
import axios from "axios";

interface CouponPageProps {
  id?: string;
  onClose?: () => void;
  action?: "view" | "edit";
  fetchCoupons?: () => void;
}

const CouponPage = ({ id, onClose, action, fetchCoupons }: CouponPageProps) => {
  const navigate = useNavigate();

  const initialCouponState = {
    couponId: "",
    couponCode: "",
    status: "active",
    couponName: "",
    description: "",
    branch: [] as { _id: string; name: string }[],
    branchId: [] as { _id: string; branchName: string }[],
  };

  const [coupon, setCoupon] =
    useState<Omit<Coupons, "_id" | "createdAt" | "updatedAt" | "__v">>(
      initialCouponState
    );
  const [branches, setBranches] = useState<any[]>([]);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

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
  //   if (id && (isEditMode || isViewMode)) {
  //     const fetchCoupon = async () => {
  //       try {
  //         const couponData = await getCouponById(id);
  //         console.log('Selected Coupon Data:', couponData);
  //         if (couponData) {
  //           const storedBranches = sessionStorage.getItem('branches');
  //           const parsedBranches = storedBranches
  //             ? JSON.parse(storedBranches)
  //             : [];

  //           console.log('Parsed Branches from sessionStorage:', parsedBranches);

  //           // Ensure branchId is always treated as an array
  //           const branchIds = Array.isArray(couponData.branchId)
  //             ? couponData.branchId
  //             : [couponData.branchId];

  //           // Map branchIds to their corresponding branch details
  //           const updatedBranches = branchIds.map((branchId: any) => {
  //             const matchingBranch = parsedBranches.find(
  //               (branch: { _id: string; name: string }) =>
  //                 branch._id === branchId
  //             );

  //             return matchingBranch
  //               ? { _id: matchingBranch._id, name: matchingBranch.name }
  //               : { _id: branchId, name: 'Unknown Branch' }; // Handle unknown branches
  //           });

  //           console.log('Updated Branches for Coupon:', updatedBranches);
  //           setCoupon({
  //             ...couponData,
  //             branch: updatedBranches,
  //           });
  //           console.log(couponData);
  //         } else {
  //         }
  //       } catch (error) {
  //         console.error('Error fetching coupon:', error);
  //       }
  //     };
  //     fetchCoupon();
  //   }
  // }, [id, isEditMode, isViewMode]);

  useEffect(() => {
    if (id && (isEditMode || isViewMode)) {
      const fetchCoupon = async () => {
        try {
          const couponData = await getCouponById(id);
          console.log("Selected Coupon Data:", couponData);
          if (couponData) {
            const storedBranches = sessionStorage.getItem("branches");
            const parsedBranches = storedBranches
              ? JSON.parse(storedBranches)
              : [];

            console.log("Parsed Branches from sessionStorage:", parsedBranches);

            const branchIds = Array.isArray(couponData.branchId)
              ? couponData.branchId
              : [couponData.branchId];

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

            setCoupon({
              ...couponData,
              branch: updatedBranches,
            });
          }
        } catch (error) {
          console.error("Error fetching coupon:", error);
        }
      };
      fetchCoupon();
    }
  }, [id, isEditMode, isViewMode]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (isViewMode) return;
    setCoupon({
      ...coupon,
      [e.target.id]: e.target.value,
    });
    setErrors((prev) => ({ ...prev, [e.target.id]: "" }));
  };

  const handleBranchChange = (
    selectedBranches: { _id: string; name: string }[]
  ) => {
    const validBranches = selectedBranches.filter(
      (branch) => branch._id && branch.name
    );

    setCoupon((prevCoupon) => ({
      ...prevCoupon,
      branch: validBranches,
    }));
  };

  const validate = (payload: unknown) => {
    console.log("This is coupon:", payload);
    const result = CouponSchema.safeParse(payload);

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
    return true;
  };

  const handleSaveClick = async () => {
    try {
      let transformedBranchId: string[] = [];
      if (Array.isArray(coupon.branch)) {
        transformedBranchId = coupon.branch.map((branch) => branch._id); // Extract _id from branch array
      }

      const payload = {
        ...coupon,
        branchId: transformedBranchId,
      };
      
      console.log("Payload to send:", payload);
      if (!validate(payload)) return; 


      if (isEditMode && id) {
        if (!validate(payload)) return;
        console.log("Updating coupon...", payload);
        await updateCoupon(id, payload as any);
      } else {
        console.log("Adding new coupon...", payload);
        await addCoupon(payload as any);
        setCoupon(initialCouponState);
      }

      if (fetchCoupons) {
        console.log("Calling fetchCoupons...");
        fetchCoupons();
      } else {
        console.error("fetchCoupons is not defined");
      }

      if (onClose) {
        onClose();
      }

      navigate("/coupons");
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
  console.log(errors.couponCode);
  return (
    <div className="">
      <DialogContainer
        open={true}
        onOpenChange={onClose}
        title={
          <Breadcrumbs
            textColor="popupTitle"
            items={[
              { label: "Offer Management", href: "/coupons" },
              { label: "Coupon Type", href: "/coupons" },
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
                onClick={() => {
                  console.log("Button clicked");
                  handleSaveClick();
                }}
              />
            </>
          )
        }
        headerClassName="bg-black p-4 text-white"
      >
        <div className="grid gap-4 px-0 pt-5 font-inter">
          <div className="flex flex-col space-y-2">
            {isViewMode ? (
              <InputField
                id="branch"
                label="Branch"
                value={
                  coupon.branch && coupon.branch.length > 0
                    ? coupon.branch.map((branch) => branch.name).join(", ")
                    : "No branch selected"
                }
                onChange={() => { }}
                disabled={true}
                placeholder="Branch"

              />
            ) : (
              <MultiSelectDropdown
                label="Branch"
                options={branches.map((branch) => ({
                  _id: branch._id,
                  name: branch.name,
                }))}
                selectedValues={coupon.branch}
                onValueChange={handleBranchChange}
                placeholder="Select Branches"
                error={errors.branch}
              />
            )}
          </div>
          <InputField
            id="couponCode"
            label="Coupon Code"
            value={coupon.couponCode}
            onChange={handleInputChange}
            placeholder="Enter your Coupon Code"
            error={errors.couponCode}
            disabled={isViewMode}
          />
          <InputField
            id="couponName"
            label="Coupon Name"
            value={coupon.couponName}
            onChange={handleInputChange}
            placeholder="Enter your Coupon Name"
            error={errors.couponName}
            disabled={isViewMode}
          />
          <InputField
            id="description"
            label="Description"
            value={coupon.description}
            onChange={handleInputChange}
            error={errors.description}
            isTextArea={isEditMode}
            // className="w-full h-32 p-2 border rounded-md text-wrap border-placeholderColor"
            disabled={isViewMode}
          />
        </div>
      </DialogContainer>
    </div>
  );
};

export default CouponPage;
