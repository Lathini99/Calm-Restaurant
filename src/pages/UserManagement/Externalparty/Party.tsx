import { useEffect, useState, ChangeEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Breadcrumbs from "@/components/breadcrumbs";
import InputField from "@/components/customComponents/InputFiled2";
import CustomButton from "@/components/buttons/CustomButton";
import {
  addParty,
  updateParty,
  getPartyById,
  getPartyConstants,
  getRoles,
} from "@/api/partyApi";
import PhoneNumberField from "@/components/customComponents/phoneNumberField";
import { Label } from "@radix-ui/react-label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Party, Role } from "@/types";
import CustomLabel from "@/components/customComponents/CustomLabel";
import { Upload } from "lucide-react";
import { Input } from "@/components/ui/input";
import { externalPartySchema } from "@/validations/party.validation";
import MultiSelectDropdown from "@/components/customComponents/MultiSelectDropdown";
import SearchableDropdown from "@/components/customComponents/SearchableDropdown";
import axios from "axios";

interface AddExternalPartyProps {
  onClose?: () => void;
  action?: "view" | "edit";
  fetchParties?: () => void;
}

const PartyAddNew = ({
  onClose,
  action,
  fetchParties,
}: AddExternalPartyProps) => {
  const { id } = useParams<{ id: string }>();

  const navigate = useNavigate();

  const initialPartyState = {
    partyId: "",
    firstName: "",
    lastName: "",
    email: "",
    contactNo: "",
    role: "", // Store role as _id
    nic: "",
    nicFront: "",
    nicBack: "",
    vehicleType: "",
    vehicleNo: "",
    isSendPendingEmail: false,
    isNewUser: true,
    isDeleted: false,
    branch: [] as { _id: string; name: string }[],
    branchId: [] as { _id: string; branchName: string }[],
  };

  const [party, setParty] =
    useState<Omit<Party, "_id" | "createdAt" | "updatedAt">>(initialPartyState);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [roles, setRoles] = useState<Role[]>([]);
  const [branches, setBranches] = useState<any[]>([]);
  const [vehicleTypes, setVehicleTypes] = useState<any[]>([]);

  const isViewMode = action === "view";
  const isEditMode = action === "edit";

  function handleClose() {
    navigate("/external-party");
  }

  // const fetchRoles = async () => {
  //   try {
  //     const rolesData = await getRoles();
  //     setRoles(rolesData);
  //   } catch (error) {
  //     console.error("Error fetching roles:", error);
  //   }
  // };
  const fetchRoles = async () => {
    try {
      const rolesData = await getRoles();
      // Filter roles where allowedfor is "External User" or "Both"
      const externalOrBothRoles = rolesData.filter(
        (role) =>
          role.allowedfor === "External User" || role.allowedfor === "Both"
      );
      setRoles(externalOrBothRoles);
    } catch (error) {
      console.error("Error fetching roles:", error);
    }
  };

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
      const fetchParty = async () => {
        try {
          const partyData = await getPartyById(id);
          console.log("Selected User Data:", partyData);

          if (partyData) {
            // Fetch branches from session storage
            const storedBranches = sessionStorage.getItem("branches");
            const parsedBranches = storedBranches
              ? JSON.parse(storedBranches)
              : [];

            console.log("Parsed Branches from sessionStorage:", parsedBranches);

            // Ensure branchId is always treated as an array
            const branchIds = Array.isArray(partyData.branchId)
              ? partyData.branchId
              : [partyData.branchId];

            // Map branchIds to their corresponding branch details
            const updatedBranches = branchIds.map((branchId: any) => {
              const matchingBranch = parsedBranches.find(
                (branch: { _id: string; name: string }) =>
                  branch._id === branchId
              );

              return matchingBranch
                ? { _id: matchingBranch._id, name: matchingBranch.name }
                : { _id: branchId, name: "Unknown Branch" }; // Handle unknown branches
            });

            console.log("Updated Branches for User:", updatedBranches);

            const roleId = (partyData.role as unknown as Role)?._id || "";

            // Set the system user state with updated branch data
            setParty({
              ...partyData,
              branch: updatedBranches,
              role: roleId, // Store the role as _id
              nicFront: partyData.nicFrontImage || "", // Ensure nicFront is correctly assigned
              nicBack: partyData.nicBackImage || "", // Ensure nicBack is correctly assigned
            });
          }
        } catch (error) {
          console.error("Error fetching user:", error);
        }
      };

      fetchParty();
    }
  }, [id, isEditMode, isViewMode]);

  const fetchVehicleTypes = async () => {
    try {
      const { vehicleType } = await getPartyConstants();
      setVehicleTypes(Object.values(vehicleType)); // Convert the vehicleType object to an array of values
    } catch (error) {
      console.error("Error fetching vehicle types:", error);
    }
  };

  useEffect(() => {
    fetchRoles();
    fetchVehicleTypes();
  }, []);

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (isViewMode) return;
    setParty({
      ...party,
      [e.target.id]: e.target.value,
    });
    setErrors((prev) => ({ ...prev, [e.target.id]: "" }));
  };

  const handlePhoneNumberChange = (value: string) => {
    if (isViewMode) return;
    setParty({
      ...party,
      contactNo: value,
    });
    setErrors((prev) => ({ ...prev, contactNo: "" }));
  };

  const handleRoleChange = (roleId: string) => {
    if (isViewMode) return;

    const selectedRole = roles.find((role) => role._id === roleId);

    if (selectedRole) {
      setParty({ ...party, role: selectedRole._id });
    }

    setErrors((prev) => ({ ...prev, role: "" }));
  };

  const handleBranchChange = (
    selectedBranches: { _id: string; name: string }[]
  ) => {
    const validBranches = selectedBranches.filter(
      (branch) => branch._id && branch.name
    );

    setParty((prevParty) => ({
      ...prevParty,
      branch: validBranches,
    }));
  };

  const handleVehicleTypeChange = (vehicleType: string) => {
    if (isViewMode) return;

    if (party.vehicleType !== vehicleType) {
      setParty((prevParty) => ({
        ...prevParty,
        vehicleType,
      }));

      setErrors((prevErrors) => ({
        ...prevErrors,
        vehicleType: "",
      }));
    }
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    if (isViewMode) return;

    const file = e.target.files?.[0];
    const fieldId = e.target.id; // This will be 'nicFront' or 'nicBack'

    if (file) {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "xtypbke7"); // Your Cloudinary preset

      try {
        const response = await fetch(import.meta.env.VITE_APP_CLOUDINARY_API, {
          method: "POST",
          body: formData,
        });

        const data = await response.json();
        const { secure_url } = data;

        console.log(`${fieldId} uploaded URL:`, secure_url); // Log the URL

        setParty((prevParty) => ({
          ...prevParty,
          [fieldId]: secure_url, // Update the correct field
        }));

        console.log("Updated Party State:", party); // Check the updated state
      } catch (error) {
        console.error("Error uploading image:", error);
      }
    }
  };

  const validate = (payload: unknown) => {
    console.log("This is External User:", payload);
    const result = externalPartySchema.safeParse(payload);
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
      let transformedBranchId: string[] = [];

      if (Array.isArray(party.branch)) {
        transformedBranchId = party.branch.map((branch) => branch._id); // Extract _id from branch array
      }

      const payload = {
        ...party,
        //role: typeof party.role === 'object' ?party.role._id : party.role, // Ensure role is in the correct format
        branchId: transformedBranchId, // Set branch IDs
        nicFrontImage: party.nicFront, // Ensure nicFrontImage and nicBackImage are included
        nicBackImage: party.nicBack,
      };

      console.log("Payload to send:", payload);

      if (isEditMode && id) {
        if (!validate(payload)) return;
        console.log("Updating System User:", payload);
        await updateParty(id, payload as any);
      } else {
        if (!validate(payload)) return;
        console.log("Adding New System User:", payload);
        await addParty(payload as any);
        setParty(initialPartyState); // Reset the form
      }

      if (fetchParties) {
        console.log("Fetching Users...");
        fetchParties();
      }

      if (onClose) {
        onClose();
      }

      navigate("/external-party", { replace: true });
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
      <div className="p-3">
        <Breadcrumbs
          items={[
            { label: "User Management", href: "/user" },
            { label: "External Party", href: "/external-party" },
            {
              label: isEditMode ? "Edit" : isViewMode ? "View" : "Add",
              href: "",
              isCurrent: true,
            },
          ]}
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          <div className="flex flex-col space-y-2">
            {isViewMode ? (
              <InputField
                id="branch"
                label="Branch"
                value={
                  party.branch && party.branch.length > 0
                    ? party.branch.map((branch) => branch.name).join(", ")
                    : "No branch selected"
                }
                onChange={() => {}}
                disabled={true}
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
                selectedValues={party.branch}
                onValueChange={handleBranchChange}
                placeholder="Select Branches"
                error={errors.branch}
              />
            )}
          </div>
          <PhoneNumberField
            id="contactNo"
            label="Contact Number"
            value={party.contactNo}
            onChange={handlePhoneNumberChange}
            disabled={isViewMode}
            placeholder="Enter your Contact Number"
            error={errors.contactNo}
            country="lk"
          />
          <InputField
            id="firstName"
            label="First Name"
            value={party.firstName}
            onChange={handleInputChange}
            error={errors.firstName}
            placeholder="Enter your First Name"
            disabled={isViewMode}
          />
          <InputField
            id="lastName"
            label="Last Name"
            value={party.lastName}
            onChange={handleInputChange}
            error={errors.lastName}
            placeholder="Enter your Last Name"
            disabled={isViewMode}
          />
          {/* <div className="flex flex-col space-y-2">
            <Label className="font-inter font-semibold text-[14px]">Role</Label>
            <Select onValueChange={handleRoleChange} disabled={isViewMode}>
              <SelectTrigger className="h-12 text-sm text-black border rounded-lg border-placeholderColor pl-7 font-inter">
                <SelectValue
                  className="text-xs placeholder:text-black pl-7"
                  placeholder={
                    roles.find((role) => role._id === party.role)?.roleName ||
                    "Select your Role"
                  }
                />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Roles</SelectLabel>
                  {roles.map((role) => (
                    <SelectItem key={role._id} value={role._id}>
                      {role.roleName}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            {errors.role && (
              <p className="text-xs text-red-500">{errors.role}</p>
            )}
          </div> */}
          <div className="flex flex-col space-y-2">
            <Label className="font-inter font-semibold text-[14px]">Role</Label>
            <Select onValueChange={handleRoleChange} disabled={isViewMode}>
              <SelectTrigger className="h-12 text-sm text-black border rounded-lg border-placeholderColor font-inter pl-7">
                <SelectValue
                  className="text-sm placeholder:text-black font-inter pl-7"
                  placeholder={
                    roles.find((role) => role._id === party.role)?.roleName ||
                    "Select your Role"
                  }
                />
              </SelectTrigger>
              <SelectContent
                className={`${
                  roles.length <= 5 ? "" : "max-h-56"
                } overflow-y-auto rounded-lg border border-gray-300 shadow-lg`}
              >
                <SelectGroup>
                  <SelectLabel>Roles</SelectLabel>
                  {roles.map((role) => (
                    <SelectItem key={role._id} value={role._id}>
                      {role.roleName}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            {errors.role && (
              <p className="text-xs text-red-500 font-inter">{errors.role}</p>
            )}
          </div>

          <InputField
            id="email"
            label="Email"
            value={party.email}
            onChange={handleInputChange}
            error={errors.email}
            placeholder="Enter your Email"
            disabled={isViewMode}
          />
          <div className="flex flex-col w-full space-y-2">
            {/* {isViewMode ? (
              <InputField
                id="vehicleType"
                label="Vehicle Type"
                value={party.vehicleType}
                onChange={handleInputChange}
                disabled={isViewMode}
                placeholder="Enter Vehicle Type"
                error={errors.vehicleType}
              />
            ) : (
              <SearchableDropdown
                label="Vehicle Type"
                options={vehicleTypes}
                selectedValue={party.vehicleType}
                onValueChange={handleVehicleTypeChange}
                placeholder="Select your Vehicle Type (Bike/Car/Bicycle)"
                error={errors.vehicleType}
                disabled={isViewMode}
              />
            )} */}
            <SearchableDropdown
              label="Vehicle Type"
              options={vehicleTypes}
              selectedValue={party.vehicleType}
              onValueChange={handleVehicleTypeChange}
              placeholder="Select your Vehicle Type"
              disabled={isViewMode}
              error={errors.vehicleType}
            />
          </div>

          <InputField
            id="vehicleNo"
            label="Vehicle No"
            value={party.vehicleNo}
            onChange={handleInputChange}
            error={errors.vehicleNo}
            placeholder="Enter Vehicle No"
            disabled={isViewMode}
          />
          <InputField
            id="nic"
            label="NIC Number"
            value={party.nic}
            onChange={handleInputChange}
            error={errors.nic}
            placeholder="Enter your NIC Number"
            disabled={isViewMode}
          />
        </div>
        <div className="grid grid-cols-2 gap-5 mt-6">
          <div className="relative flex-col flex-1 space-y-1">
            <CustomLabel
              htmlFor="nicFront"
              name="NIC Upload / Driving License (Front)"
            />
            <div className="flex items-center space-x-4">
              {party.nicFront && (
                <img
                  src={party.nicFront}
                  alt="NIC Front"
                  className="w-full h-[300px]  object-contain border border-gray-300 rounded-md max-w-[25vw]"
                />
              )}
              {!isViewMode && (
                <div className="relative w-full h-20 border rounded-md border-placeholderColor ">
                  <Upload className="absolute w-5 transform -translate-x-1/2 top-2 left-1/2 text-placeholderColor" />
                  <label
                    htmlFor="nicFront"
                    className="flex items-center justify-center h-20 text-sm font-normal cursor-pointer text-placeholderColor"
                  >
                    NIC / License Front View
                  </label>
                  <Input
                    id="nicFront"
                    type="file"
                    onChange={handleFileChange}
                    className="hidden"
                    accept="image/*"
                  />
                </div>
              )}
            </div>
            {errors.nicFront && (
              <p className="text-xs font-medium text-red-500">
                {errors.nicFront}
              </p>
            )}
          </div>
          <div className="relative flex-col flex-1 space-y-1">
            <CustomLabel
              htmlFor="nicBack"
              name="NIC Upload / Driving License (Back)"
            />
            <div className="flex items-center space-x-4">
              {party.nicBack && (
                <img
                  src={party.nicBack}
                  alt="NIC Back"
                  className="w-full h-[300px] object-contain border border-gray-300 rounded-md max-w-[25vw]"
                />
              )}
              {!isViewMode && (
                <div className="relative w-full h-20 border rounded-md border-placeholderColor">
                  <Upload className="absolute w-5 transform -translate-x-1/2 top-2 left-1/2 text-placeholderColor" />
                  <label
                    htmlFor="nicBack"
                    className="flex items-center justify-center h-20 text-sm font-normal cursor-pointer text-placeholderColor"
                  >
                    NIC / License Back View
                  </label>
                  <Input
                    id="nicBack"
                    type="file"
                    onChange={handleFileChange}
                    className="hidden"
                    accept="image/*"
                  />
                </div>
              )}
            </div>
            {errors.nicBack && (
              <p className="text-xs font-medium text-red-500">
                {errors.nicBack}
              </p>
            )}
          </div>
        </div>
        {isViewMode ? (
          <div className="flex justify-end gap-3 mt-4">
            <CustomButton name="back" color="[#111827]" onClick={handleClose} />
          </div>
        ) : (
          <div className="flex justify-end gap-3 mt-6">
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

export default PartyAddNew;
