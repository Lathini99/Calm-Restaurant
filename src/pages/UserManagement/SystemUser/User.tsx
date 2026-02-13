import { useEffect, useState, ChangeEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Breadcrumbs from "@/components/breadcrumbs";
import InputField from "@/components/customComponents/InputFiled2";
import CustomButton from "@/components/buttons/CustomButton";
import {
  AddUserFormValues,
  systemUserSchema,
} from "@/validations/systemUser.validation";
import { addUser, getRoles, getUserById, updateUser } from "@/api/userApi";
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
import { Role, SystemUser } from "@/types";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import MultiSelectDropdown from "@/components/customComponents/MultiSelectDropdown";
import axios from "axios";

interface AddSystemUserProps {
  id?: string;
  onClose?: () => void;
  action?: "view" | "edit";
  fetchUsers?: () => void;
}

const UserAddNew = ({
  // id,
  onClose,
  action,
  fetchUsers,
}: AddSystemUserProps) => {
  const { id } = useParams<{ id: string }>();

  const isViewMode = action === "view";
  const isEditMode = action === "edit";

  const navigate = useNavigate();

  const initialUserState = {
    // _id: "",
    userId: "",
    firstName: "",
    lastName: "",
    email: "",
    contactNo: "",
    branch: [] as { _id: string; name: string }[],
    branchId: [] as { _id: string; branchName: string }[],
    role: "", // Store role as _id
    nic: "",
    isSendPendingEmail: false,
    isNewUser: true,
    isDeleted: false,
    isExternalUser: false,
  };

  const [systemUser, setSystemUser] =
    useState<Omit<SystemUser, "_id" | "createdAt" | "updatedAt">>(
      initialUserState
    );
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [roles, setRoles] = useState<Role[]>([]);
  // const [user, setUser] = useState<SystemUser[]>([]);
  const [branches, setBranches] = useState<any[]>([]);

  // function handleClose() {
  //   navigate("/user");
  // }

  // const fetchRoles = async () => {
  //   try {
  //     const rolesData = await getRoles();
  //     setRoles(rolesData);
  //   } catch (error) {
  //     console.error('Error fetching roles:', error);
  //   }
  // };

  const fetchRoles = async () => {
    try {
      const rolesData = await getRoles();
      // Filter roles where allowedfor is "External User" or "Both"
      const externalOrBothRoles = rolesData.filter(
        (role) =>
          role.allowedfor === "System User" || role.allowedfor === "Both"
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

  // useEffect(() => {
  //   if (id && (isEditMode || isViewMode)) {
  //     const fetchUser = async () => {
  //       try {
  //         const userData = await getUserById(id);
  //         console.log(userData, "select user");
  //         if (userData) {
  //         const storedBranches = sessionStorage.getItem('branches');
  //         const parsedBranches = storedBranches ? JSON.parse(storedBranches) : [];

  //         console.log('Parsed Branches from sessionStorage:', parsedBranches);

  //         const branchIds = Array.isArray(userData.branchId)
  //           ? userData.branchId
  //           : [userData.branchId];

  //         const updatedBranches = branchIds.map((branchId: any) => {
  //           const matchingBranch = parsedBranches.find(
  //             (branch: { _id: string; name: string }) => branch._id === branchId._id
  //           );

  //           return matchingBranch
  //             ? { _id: matchingBranch._id, name: matchingBranch.name }
  //             : {
  //                 _id: branchId._id,
  //                 name: branchId.branchName || 'Unknown Branch',
  //               };
  //         });

  //         console.log('Updated Branches for User:', updatedBranches);
  //           const roleId =
  //             typeof userData.role === "object" && userData.role
  //               ? userData.role._id
  //               : "";
  //           setSystemUser({
  //             ...userData,
  //             branch: updatedBranches,
  //             role: roleId, // Store the _id of the role
  //           });
  //         } else {
  //         }
  //       } catch (error) {
  //         console.error("Error fetching user:", error);
  //       }
  //     };
  //     fetchUser();
  //   }
  // }, [id, isEditMode, isViewMode]);

  useEffect(() => {
    if (id && (isEditMode || isViewMode)) {
      const fetchUser = async () => {
        try {
          const userData = await getUserById(id);
          console.log("Selected User Data:", userData);

          if (userData) {
            // Fetch branches from session storage
            const storedBranches = sessionStorage.getItem("branches");
            const parsedBranches = storedBranches
              ? JSON.parse(storedBranches)
              : [];

            console.log("Parsed Branches from sessionStorage:", parsedBranches);

            // Ensure branchId is always treated as an array
            const branchIds = Array.isArray(userData.branchId)
              ? userData.branchId
              : [userData.branchId];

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

            const roleId =
              typeof userData.role === "object" && userData.role
                ? userData.role._id
                : "";

            // Set the system user state with updated branch data
            setSystemUser({
              ...userData,
              branch: updatedBranches,
              role: roleId, // Store the role as _id
            });
          }
        } catch (error) {
          console.error("Error fetching user:", error);
        }
      };

      fetchUser();
    }
  }, [id, isEditMode, isViewMode]);

  useEffect(() => {
    fetchRoles();
  }, []);

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (isViewMode) return;
    setSystemUser({
      ...systemUser,
      [e.target.id]: e.target.value,
    });
    setErrors((prev) => ({ ...prev, [e.target.id]: "" }));
  };

  const handlePhoneNumberChange = (value: string) => {
    if (isViewMode) return;
    setSystemUser({
      ...systemUser,
      contactNo: value,
    });
    setErrors((prev) => ({ ...prev, contactNo: "" }));
  };

  const handleRoleChange = (roleId: string) => {
    if (isViewMode) return;

    const selectedRole = roles.find((role) => role._id === roleId);

    if (selectedRole) {
      setSystemUser({ ...systemUser, role: selectedRole._id });
    }

    setErrors((prev) => ({ ...prev, role: "" }));
  };

  const handleBranchChange = (
    selectedBranches: { _id: string; name: string }[]
  ) => {
    const validBranches = selectedBranches.filter(
      (branch) => branch._id && branch.name
    );

    setSystemUser((prevSystemUser) => ({
      ...prevSystemUser,
      branch: validBranches,
    }));
  };

  const {
    formState: {},
  } = useForm<AddUserFormValues>({
    resolver: zodResolver(systemUserSchema),
    defaultValues: {
      //branch: "",
      branch: [],
      firstName: "",
      lastName: "",
      nic: "",
      role: "",
      contactNo: "",
      email: "",
    },
  });

  // const validate = () => {
  //   console.log("Validating form data...");
  //   const result = systemUserSchema.safeParse(systemUser);
  //   if (!result.success) {
  //     console.log("Validation errors:", result.error.errors);
  //     const newErrors = result.error.errors.reduce((acc, curr) => {
  //       acc[curr.path[0]] = curr.message;
  //       return acc;
  //     }, {} as { [key: string]: string });
  //     setErrors(newErrors);
  //     return false;
  //   }
  //   setErrors({});
  //   return true;
  // };

  // const handleSaveClick = async () => {
  //   if (!validate()) {
  //     console.log("Validation failed");
  //     return;
  //   }

  //   try {
  //     if (isEditMode && id) {
  //       await updateUser(id, systemUser);
  //     } else {
  //       await addUser(systemUser);
  //       setSystemUser(initialUserState);
  //     }

  //     if (fetchUsers) {
  //       fetchUsers();
  //     }

  //     if (onClose) {
  //       onClose();
  //     }

  //     navigate("/user", { replace: true });
  //   } catch (error: any) {
  //     console.error("Error saving user:", error);
  //   } finally {
  //     if (fetchUsers) {
  //       await fetchUsers();
  //     }
  //   }
  // };

  const validate = (payload: unknown) => {
    console.log("This is System User:", payload);
    const result = systemUserSchema.safeParse(payload);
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

      if (Array.isArray(systemUser.branch)) {
        transformedBranchId = systemUser.branch.map((branch) => branch._id); // Extract _id from branch array
      }

      const payload = {
        ...systemUser,
        role:
          typeof systemUser.role === "object"
            ? systemUser.role._id
            : systemUser.role, // Ensure role is in the correct format
        branchId: transformedBranchId, // Set branch IDs
      };

      console.log("Payload to send:", payload);

      if (isEditMode && id) {
        if (!validate(payload)) return;
        console.log("Updating System User:", payload);
        await updateUser(id, payload as any);
      } else {
        if (!validate(payload)) return;
        console.log("Adding New System User:", payload);
        await addUser(payload as any);
        setSystemUser(initialUserState); // Reset the form
      }

      if (fetchUsers) {
        console.log("Fetching Users...");
        fetchUsers();
      }

      if (onClose) {
        onClose();
      }

      navigate("/user", { replace: true });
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
      <div className="p-2">
        <Breadcrumbs
          items={[
            { label: "User Management", href: "/user" },
            { label: "System User", href: "/user" },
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
                  systemUser.branch && systemUser.branch.length > 0
                    ? systemUser.branch.map((branch) => branch.name).join(", ")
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
                selectedValues={systemUser.branch}
                onValueChange={handleBranchChange}
                placeholder="Select Branches"
                error={errors.branch}
              />
            )}
          </div>
          <PhoneNumberField
            id="contactNo"
            label="Contact Number"
            value={systemUser.contactNo}
            onChange={handlePhoneNumberChange}
            disabled={isViewMode}
            placeholder="Enter your Contact Number"
            error={errors.contactNo}
            country="lk"
          />
          <InputField
            id="firstName"
            label="First Name"
            value={systemUser.firstName}
            onChange={handleInputChange}
            error={errors.firstName}
            placeholder="Enter your First Name"
            disabled={isViewMode}
          />
          <InputField
            id="lastName"
            label="Last Name"
            value={systemUser.lastName}
            onChange={handleInputChange}
            error={errors.lastName}
            placeholder="Enter your Last Name"
            disabled={isViewMode}
          />
          <InputField
            id="email"
            label="Email"
            value={systemUser.email}
            onChange={handleInputChange}
            error={errors.email}
            placeholder="Enter your Email"
            disabled={isViewMode}
          />
          {/* <div className="flex flex-col space-y-2">
            <Label className="font-inter font-semibold text-[14px]">Role</Label>
            <Select onValueChange={handleRoleChange} disabled={isViewMode}>
              <SelectTrigger className="h-12 text-sm text-black border rounded-lg border-placeholderColor font-inter pl-7">
                <SelectValue
                  className="text-sm placeholder:text-black font-inter pl-7"
                  placeholder={
                    roles.find((role) => role._id === systemUser.role)
                      ?.roleName || 'Select your Role'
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
              <p className="text-xs text-red-500 font-inter">{errors.role}</p>
            )}
          </div> */}
          <div className="flex flex-col space-y-2">
            <Label className="font-inter font-semibold text-[14px]">Role</Label>
            <Select onValueChange={handleRoleChange} disabled={isViewMode}>
              <SelectTrigger className="h-12 text-sm text-black border rounded-lg border-placeholderColor font-inter pl-7">
                <SelectValue
                  className="text-sm placeholder:text-black font-inter pl-7"
                  placeholder={
                    roles.find((role) => role._id === systemUser.role)
                      ?.roleName || "Select your Role"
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
            id="nic"
            label="NIC Number"
            value={systemUser.nic}
            onChange={handleInputChange}
            error={errors.nic}
            placeholder="Enter your NIC Number"
            disabled={isViewMode}
          />
        </div>

        <div className="flex justify-end mt-10">
          <div className="flex flex-row items-center space-x-2">
            <CustomButton
              name="back"
              color="[#111827]"
              onClick={() => navigate(-1)}
            />
            {!isViewMode && (
              <CustomButton
                name={isEditMode ? "Update" : "Save"}
                color="[#C3375F]"
                onClick={handleSaveClick}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserAddNew;
