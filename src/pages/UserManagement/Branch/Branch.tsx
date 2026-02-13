import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import DialogContainer from "@/components/userManagement/user/dialogContainer";
import Breadcrumbs from "@/components/breadcrumbs";
import InputField from "@/components/customComponents/InputFiled2";
import CustomButton from "@/components/buttons/CustomButton";
import { UserBranch } from "@/types";
import { branchSchema } from "@/validations/branch.validation";
import { addBranch, getBranchById, updateBranch } from "@/api/branchApi";
import axios from "axios";
import FrontendUrlInput from "@/components/customComponents/FrontendUrlInput";

interface BranchProps {
  id?: string;
  onClose?: () => void;
  action?: "view" | "edit";
  fetchBranches?: () => void;
}

const Branch = ({ id, onClose, action, fetchBranches }: BranchProps) => {
  const navigate = useNavigate();
  const { id: paramId } = useParams<{ id: string }>();
  console.log("Params:", { id: paramId }); // Log params

  const tenantIdFromSession = sessionStorage.getItem("currentTenant");

  const initialBranchState = {
    _id: "",
    branchId: "",
    branchName: "",
    tenantId: tenantIdFromSession || "",
    frontendUrl: [],
  };

  const [branch, setBranch] =
    useState<Omit<UserBranch, "_id" | "createdAt" | "updatedAt" | "__v">>(
      initialBranchState
    );
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const isViewMode = action === "view";
  const isEditMode = action === "edit";

  function handleClose() {
    navigate("/branch");
  }

  useEffect(() => {
    const effectiveId = id || paramId; // Use the id from props or from params
    console.log("useEffect triggered with id:", effectiveId);

    if (effectiveId && (isEditMode || isViewMode)) {
      const fetchBranch = async () => {
        try {
          const branchData = await getBranchById(effectiveId);
          console.log("Response:", branchData); // Log response data

          if (branchData) {
            setBranch({
              branchName: branchData.branchName,
              branchId: branchData._id,
              tenantId: branchData.tenantId,
              frontendUrl: branchData.frontendUrl,
            });
          }
        } catch (error) {
          console.error("Error fetching branch:", error);
        }
      };

      fetchBranch();
    }
  }, [id, paramId, isEditMode, isViewMode]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (isViewMode) return;
    setBranch({
      ...branch,
      [e.target.id]: e.target.value,
    });
    setErrors((prev) => ({ ...prev, [e.target.id]: "" }));
  };

  const handleUrlsChange = (updatedUrls: string[]) => {
    setBranch({ ...branch, frontendUrl: updatedUrls });
    setErrors((prev) => ({ ...prev, frontendUrl: "" }));
  };

  const validate = (payload: unknown) => {
    console.log("This is Branch Payload: ", payload);
    const result = branchSchema.safeParse(payload);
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

  const handleSaveClick = async () => {
    const effectiveId = id || paramId;
    console.log("handleSaveClick invoked.");
    console.log("isEditMode:", isEditMode, "id:", effectiveId);

    try {
      const payload = {
        branchName: branch.branchName,
        branchId: branch.branchId,
        branchCode: branch.branchId,
        tenantId: branch.tenantId,
        frontendUrl: branch.frontendUrl,
      };

      console.log("Payload to send:", payload);

      if (isEditMode && effectiveId) {
        if (!validate(payload)) return;
        console.log("Updating branch...");
        await updateBranch(effectiveId, payload);

        // After updating, modify the session storage to reflect the update
        const existingBranches = JSON.parse(
          sessionStorage.getItem("branches") || "[]"
        );

        // Update the name with branchName
        const updatedBranches = existingBranches.map((existingBranch: any) =>
          existingBranch._id === effectiveId
            ? { ...existingBranch, name: payload.branchName } // Replace name with branchName
            : existingBranch
        );

        sessionStorage.setItem("branches", JSON.stringify(updatedBranches)); // Store updated branches back to session storage
      } else {
        if (!validate(payload)) return;
        console.log("Adding new branch...");
        const response = await addBranch(payload);
        const newBranch = response.data.data;

        // Prepare to store the new branch ID and name in session storage
        const newBranchData = {
          _id: newBranch._id,
          name: newBranch.branchName,
        };

        // Retrieve existing branches from session storage
        const existingBranches = JSON.parse(
          sessionStorage.getItem("branches") || "[]"
        );

        // Add the new branch data to the existing branches
        existingBranches.push(newBranchData);

        // Store the updated branches array back in session storage
        sessionStorage.setItem("branches", JSON.stringify(existingBranches));

        // Reset the state after adding
        setBranch(initialBranchState);
      }

      if (fetchBranches) {
        console.log("Fetching branches...");
        fetchBranches(); // Refresh the branches after save
      }

      if (onClose) {
        console.log("Closing dialog...");
        onClose();
      }

      navigate("/branch", { replace: true });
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
              { label: "User Management", href: "/user" },
              { label: "Branch Table", href: "/branch" },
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
              <CustomButton
                name="cancel"
                color="[#111827]"
                onClick={handleClose}
              />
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
        <div className="flex flex-col gap-6">
          <InputField
            id="branchName"
            label="Branch"
            value={branch.branchName}
            onChange={handleInputChange}
            error={errors.branchName}
            placeholder="Enter Branch Name"
            disabled={isViewMode}
          />
          <FrontendUrlInput
            urls={Array.isArray(branch.frontendUrl) ? branch.frontendUrl : []}
            onUrlsChange={handleUrlsChange}
            disabled={isViewMode}
            error={errors.frontendUrl}
          />
          {/* <FrontendUrlInput
  urls={branch.frontendUrl} // Pass the array of URLs
  onUrlsChange={(updatedUrls) => setBranch({ ...branch, frontendUrl: updatedUrls })} // Update the frontendUrl state
  disabled={isViewMode}
  error={errors.frontendUrl}
  isViewMode={isViewMode} // Control view mode
/> */}
        </div>
      </DialogContainer>
    </div>
  );
};

export default Branch;
