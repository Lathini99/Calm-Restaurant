import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import Breadcrumbs from "@/components/breadcrumbs";
import { RoleSchema } from "@/validations/role.validation";
import { Role, Permission } from "@/types";
import CustomButton from "@/components/buttons/CustomButton";
import {
  getRoles,
  getRoleById,
  getPermissions,
  updateRole,
  createRole,
  getRoleConstants,
  // deleteRoleById,
} from "@/api/roleApi";
import CustomLabel from "@/components/customComponents/CustomLabel";
import InputField from "@/components/customComponents/InputField";

import SearchableDropdown from "@/components/customComponents/SearchableDropdown";
//import MultiSelectDropdown from '@/components/customComponents/MultiSelectDropdown';
//import axios from 'axios';
// import { useCurrentUser } from "@/store/hooks/auth";

const RoleManage = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const initialRoleState = {
    _id: "",
    roleId: "",
    role: "",
    roleName: "",
    permissions: [],
    branch: [] as { _id: string; name: string }[],
    branchId: [] as { _id: string; branchName: string }[],
    externalUser: false, // Added for external user checkbox
    allowedfor: "", // Add this to match the Role type
  };

  // const allowUsers =["Both", "External User", "Sytem User"];

  const [permissionsList, setPermissionsList] = useState<Permission[]>([]);
  const [role, setRole] =
    useState<Omit<Role, "_id" | "createdAt" | "updatedAt">>(initialRoleState);
  const [roleList, setRoleList] = useState<Role[]>([]);
  //const [userList, _] = useState<Role[]>([]);
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [selectedPermissions, setSelectedPermissions] = useState<Permission[]>(
    []
  );
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [loading, setLoading] = useState<boolean>(false);
  const [addRole, setAddRole] = useState<boolean>(false);
  const [exRole, setExRole] = useState<boolean>(false);
  const [newRoleName, setNewRoleName] = useState<any>("");
  const [allowUser, setallowUser] = useState<string[]>([]);
  const [isChanged, setIsChanged] = useState<boolean>(false);
  //const [branches, setBranches] = useState<any[]>([]);
  // const loggedUserRole = useCurrentUser();
  // const isAdmin = loggedUserRole.role === "Admin";

  const initialPermissionsList = permissionsList.map((permission) => ({
    ...permission,
    checked: false,
  }));

  // useEffect(() => {
  //   const storedBranches = sessionStorage.getItem('branches');
  //   if (storedBranches) {
  //     const parsedBranches = JSON.parse(storedBranches);
  //     setBranches(parsedBranches);
  //     console.log('Branches from sessionStorage:', parsedBranches);
  //   }
  // }, []);

  // Fetch the list of roles
  const fetchRoles = async () => {
    try {
      const rolesData = await getRoles();
      setRoleList(rolesData);
    } catch (error) {
      console.error("Error fetching roles:", error);
    }
  };

  const fetchAllowUser = async () => {
    try {
      const allowedfor = await getRoleConstants();
      setallowUser(Object.values(allowedfor));
    } catch (error) {
      console.error("Error fetching allow user:", error);
    }
  };

  // const fetchAllowUser = async () => {
  //   try {
  //     const response = await getRoleConstants();
  //     setallowUser(
  //       Object.entries(response).map(([key, value]) => ({
  //         label: value,
  //         value: key,
  //       }))
  //     );
  //   } catch (error) {
  //     console.error("Error fetching allow user:", error);
  //   }
  // };

  // useEffect(() => {
  //   fetchAllowUser();
  // }, []);

  // Fetch the list of permissions and transform it into an array of permission objects
  const fetchPermissions = async () => {
    try {
      const permissionsData = await getPermissions();

      const transformedPermissions = Object.entries(permissionsData).map(
        ([key, value]) => ({
          name: value,
          key: key,
          checked: false,
          id: Number(key),
        })
      );

      setPermissionsList(transformedPermissions as unknown as Permission[]);
    } catch (error) {
      console.error("Error fetching permissions:", error);
    }
  };

  // Call fetchRoles and fetchPermissions when the component mounts
  useEffect(() => {
    fetchRoles();
    fetchPermissions();
    fetchAllowUser();
  }, [addRole]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { id, value } = e.target;
    setRole({
      ...role,
      [id]: value,
    });
    setErrors((prev) => ({ ...prev, [id]: "" }));
  };

  // const handleBranchChange = (
  //   selectedBranches: { _id: string; name: string }[]
  // ) => {
  //   const validBranches = selectedBranches.filter(
  //     (branch) => branch._id && branch.name
  //   );

  //   setRole((prevRole) => ({
  //     ...prevRole,
  //     branch: validBranches,
  //   }));
  // };

  // const handleAllowUserChange = (selectedValue: string) => {
  //   setRole((prevRole) => ({
  //     ...prevRole,
  //     allowedfor: selectedValue,
  //   }));
  //   setErrors((prev) => ({ ...prev, allowedfor: '' })); // Clear error for allowUser
  // };
  const handleAllowUserChange = (allowedfor: string) => {
    if (role.allowedfor !== allowedfor) {
      setRole((prevRole) => ({
        ...prevRole,
        allowedfor,
      }));

      setIsChanged(true);

      setErrors((prevErrors) => ({
        ...prevErrors,
        allowedfor: "",
      }));
    }
  };

  const validate = () => {
    const result = RoleSchema.safeParse(role);
    if (!result.success) {
      const newErrors = result.error.errors.reduce((acc, curr) => {
        acc[curr.path[0]] = curr.message;
        return acc;
      }, {} as { [key: string]: string });
      setErrors(newErrors);
      return false;
    }
    setErrors({});
    return true;
  };

  const handleSaveClick = async () => {
    if (!validate()) return;

    try {
      const payload = {
        ...role,
        role: role.roleId,
        allowedfor: role.allowedfor,
        branchId: role.branch.map((branch) => branch._id),
        _id: undefined,
      };

      // Log the payload to verify the data being sent
      console.log("Payload to send:", payload);
      // Ensure the role object includes the selected permissions
      const { data } = await createRole(payload as any);
      console.log("Saved Role Details:", data);
      setRole((prev) => ({ ...prev, _id: data._id }));
      setRole(initialRoleState);
      setSelectedPermissions(initialPermissionsList);
      navigate("/role");
    } catch (error) {
      console.error("Error adding role:", error);
    }
  };

  const handleUpdateClick = async () => {
    setLoading(true);

    const updatedFields: any = {
      permissions: selectedPermissions.map((p) => p.name),
      branch: role.branch,
    };

    // Check if the roleName has changed
    if (newRoleName && newRoleName !== role.roleName) {
      updatedFields.roleName = newRoleName;
    }

    try {
      // Perform the update with the necessary fields
      await updateRole(role.roleId, updatedFields);

      // Reset the state to clear out the updated data
      setRole(initialRoleState);
      setNewRoleName("");
      setSelectedPermissions([]);
      setIsChanged(false);
      setErrors({});

      fetchRoles();
      navigate("/role");
      setIsChanged(false);
    } catch (error) {
      console.error("Error updating role:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCheckboxChange = (permissionToUpdate: Permission) => {
    const updatedPermissions = permissions.map((permission) =>
      permission.key === permissionToUpdate.key
        ? { ...permission, checked: !permission.checked }
        : permission
    );
    setPermissions(updatedPermissions);

    const updatedSelectedPermissions = updatedPermissions.filter(
      (permission) => permission.checked
    );
    setSelectedPermissions(updatedSelectedPermissions);

    setRole((prevRole) => ({
      ...prevRole,
      permissions: updatedSelectedPermissions.map((p) => p.name),
    }));
    const hasChanged =
      updatedSelectedPermissions.map((p) => p.name).toString() !==
      role.permissions.map((p: { name: any }) => p.name).toString();
    setIsChanged(hasChanged || newRoleName !== role.roleName);
  };

  const handleCancel = () => {
    setAddRole(false);
    setExRole(false);
    setRole(initialRoleState);
  };

  // const handleDelete = async () => {
  //   try {
  //     await deleteRoleById(role.roleId);
  //     navigate("/role");
  //   } catch (error) {
  //     console.error("Error deleting role:", error);
  //   }
  // };

  const handleAddRole = () => {
    // Reset the selected permissions and show the Add Role form
    setSelectedPermissions([]);
    setAddRole(true);
    setRole(initialRoleState);
    setExRole(false);
    setPermissions(permissionsList);
  };

  const handleRoleChange = async (selectedRole: any) => {
    console.log(selectedRole._id, "typing");
    // if (isViewMode) return;
    setNewRoleName(selectedRole.roleName);

    try {
      const roleData: any = await getRoleById(selectedRole._id);
      setExRole(true);

      console.log(roleData, "selected role data");

      // Ensure `permissionsList` is an array before mapping
      if (!Array.isArray(permissionsList)) {
        throw new Error("permissionsList is not an array");
      }

      // Map the fetched permissions and check if they are included in the selected role's permissions
      const updatedPermissions = permissionsList.map((permission) => ({
        ...permission,
        checked: roleData.permissions.includes(permission.name),
      }));

      setRole({
        roleId: roleData._id,
        role: roleData.role,
        roleName: roleData.roleName,
        branch: roleData.branch || [],
        branchId: roleData.branchId || [],
        externalUser: roleData.externalUser === "true",
        permissions: updatedPermissions.filter((p) => p.checked),
        allowedfor: roleData.allowedfor || "",
      });

      setSelectedPermissions(updatedPermissions.filter((p) => p.checked));
      setPermissions(updatedPermissions);
      setIsChanged(false);
    } catch (error) {
      console.error("Error fetching role:", error);
    }

    setRole((prevRole) => ({
      ...prevRole,
      roleName: selectedRole,
    }));

    setErrors((prev) => ({ ...prev, roleName: "" }));
  };

  const handleRoleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setNewRoleName(e.target.value);

    // Enable the Update button if the role name is changed
    setIsChanged(value.length > 0);
  };

  return (
    <div className="flex flex-col">
      <div className="flex flex-col space-y-12 md:px-3">
        <Breadcrumbs
          items={[
            { label: "User Management", href: "/user" },
            { label: "Role", href: "/role" },
            ...(role.roleId || addRole
              ? [
                  {
                    label: role.roleId ? "Edit" : "Add",
                    href: "",
                    isCurrent: true,
                  },
                ]
              : []),
          ]}
        />
        {!addRole && (
          <div className="flex flex-row items-end justify-between ">
            <SearchableDropdown
              label="Role"
              options={roleList}
              selectedValue={role.roleName}
              onValueChange={handleRoleChange}
              placeholder="Select your Role"
              // disabled={isViewMode}
              error={errors.role}
            />

            <div className="flex justify-end items-end w-full ">
              {!exRole && (
                <Button
                  className="px-6 bg-transparent border hover:bg-transparent border-customRed text-customVeryLightGray2 rounded-xl hover:opacity-75"
                  onClick={() => handleAddRole()}
                  disabled={loading}
                >
                  Add Role
                </Button>
              )}
            </div>
          </div>
        )}

        {addRole && (
          <div className="flex flex-col space-y-8">
            <div className="flex flex-col w-full space-y-4">
              <div className="flex gap-10">
                <div className="flex flex-col w-1/2 space-y-2">
                  <CustomLabel name="Role Name" htmlFor="roleName" />
                  <InputField
                    id="roleName"
                    placeholder="Role Name"
                    value={role.roleName}
                    onChange={handleInputChange}
                    error={errors.roleName}
                  />
                  {errors.roleName && (
                    <p className="text-xs text-red-500">{errors.roleName}</p>
                  )}
                </div>
                {/* <div className="flex flex-col w-1/2 space-y-2">
                <MultiSelectDropdown
                label="Branch"
                options={branches.map((branch) => ({
                  _id: branch._id,
                  name: branch.name,
                }))}
                selectedValues={role.branch}
                onValueChange={handleBranchChange}
                placeholder="Select Branches"
              />
                </div> */}
                <div className="flex flex-col w-1/2 pr-5 space-y-2">
                  <SearchableDropdown
                    label="Allow for User"
                    options={allowUser}
                    placeholder="Allow for (External User / System User)"
                    selectedValue={role.allowedfor}
                    onValueChange={handleAllowUserChange}
                    error={errors.allowedfor}
                  />
                </div>
              </div>

              {/* External User Checkbox */}
              {/* <div className="flex items-center mt-4 space-x-2">
                <Checkbox
                  checked={role.externalUser}
                  onCheckedChange={(checked) =>
                    setRole({ ...role, externalUser: !!checked })
                  }
                />
                <label
                  htmlFor="externalUser"
                  className="text-sm font-bold font-inter"
                >
                  Allow for External User
                </label>
              </div> */}
              {/* Render the Permissions List */}
              <div className="flex w-full gap-10 mb-3">
                <div className="flex-1">
                  <Label htmlFor="permissions">Role Permissions</Label>
                  <div className="flex">
                    <div className="grid grid-cols-2 mt-4 gap-x-5 gap-y-3">
                      {permissions.map((permission, index) => (
                        <div
                          key={index}
                          className="flex items-center space-x-2"
                        >
                          <Checkbox
                            className="border-secondary data-[state=checked]:bg-customRed data-[state=checked]:text-white"
                            id={`permission-${index}`}
                            checked={selectedPermissions.includes(permission)}
                            onCheckedChange={() =>
                              handleCheckboxChange(permission)
                            }
                            //disabled={!isAdmin}
                          />
                          <label
                            htmlFor={`permission-${index}`}
                            className="text-sm font-medium leading-none font-inter"
                          >
                            {permission.name}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-row items-center justify-end space-x-4">
              <CustomButton
                name="Back"
                color="[#111827]"
                onClick={() => handleCancel()}
              />
              <CustomButton
                name="Save"
                color="[#C3375F]"
                onClick={id ? handleUpdateClick : handleSaveClick}
                disabled={!role.roleName || selectedPermissions.length === 0 || !isChanged || loading}
              />
            </div>
          </div>
        )}

        <div className="flex flex-row">
          {exRole && (
            <div className="flex flex-col space-y-8 w-full">
              <div className="flex gap-2">
                <div className="flex flex-col space-y-2 w-1/2">
                  <CustomLabel name="Role Name" htmlFor="roleName" />
                  <InputField
                    id="roleName"
                    placeholder="Enter Role Name"
                    value={newRoleName}
                    onChange={handleRoleNameChange}
                  />
                </div>
                <div className="flex flex-col w-1/2 pr-5 space-y-2">
                  <SearchableDropdown
                    label="Allow for User"
                    options={allowUser}
                    placeholder="Allow for (External User / System User)"
                    selectedValue={role.allowedfor}
                    onValueChange={handleAllowUserChange}
                    error={errors.allowedfor}
                  />
                </div>
              </div>
              <div className="flex w-full gap-10 mb-3">
                <div className="flex-1">
                  <Label htmlFor="permissions">Role Permissions</Label>
                  <div className="flex">
                    <div className="grid grid-cols-2 mt-4 gap-x-5 gap-y-3">
                      {permissions.map((permission, index) => (
                        <div
                          key={index}
                          className="flex items-center space-x-2"
                        >
                          <Checkbox
                            className="border-secondary data-[state=checked]:bg-customRed data-[state=checked]:text-white"
                            id={`permission-${index}`}
                            checked={permission.checked}
                            onCheckedChange={() =>
                              handleCheckboxChange(permission)
                            }
                          />
                          <label
                            htmlFor={`permission-${index}`}
                            className="text-sm font-medium leading-none font-inter"
                          >
                            {permission.name}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
        {exRole && (
          <div className="flex justify-end gap-5 mt-10">
            {/* <ConfirmDialog
              triggerButtonContent={
                <CustomButton
                  name="Delete"
                  color={`${isAdmin ? "[#C3375F]" : "[#00000]"}`}
                  textColor={`${isAdmin ? "white" : "black"}`}
                  border={`${isAdmin ? "none" : "black"}`}
                  disabled={!isAdmin}
                />
              }
              dialogTitle="Are you sure you want to delete this Role?"
              onConfirm={() => handleDelete()}
              triggerButtonProps={{
                variant: "ghost",
                className: "p-0 hover:bg-transparent",
                onClick: (e) => e.stopPropagation(),
              }}
            /> */}
            <CustomButton
              name="Cancel"
              color="[#111827]"
              onClick={() => handleCancel()}
            />
            <CustomButton
              name="Update"
              color="[#C3375F]"
              onClick={handleUpdateClick}
              disabled={!isChanged || loading}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default RoleManage;
