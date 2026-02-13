import React, { useEffect, useState } from "react";
import { Table } from "@tanstack/react-table";
import SearchBar from "@/components/tableToolBar/SearchBar";
import SearchFieldDropdown from "@/components/tableToolBar/SearchFieldDropdown";
import { FilterButton } from "@/components/tableToolBar/FilterButton";
import BranchFieldDropdown from "../../tableToolBar/BranchFieldDropdown";
import DownloadButton from "@/components/tableToolBar/DownloadReportButton";
import { RoleProps } from "@/types";
// import DownloadButton from '@/components/tableToolBar/DownloadReportButton';

interface DataTableToolbarProps<TData> {
  table: Table<TData>;
  searchValue: string;
  setSearchValue: (value: string) => void;
  fetchParties: (branchIds?: string[] | string) => Promise<void>;
  searchField: string;
  setSearchField: (field: string) => void;
  selectedBranch: string | undefined;
  setSelectedBranch: (branchId: string | undefined) => void;
  rolesData: RoleProps[];
}

export function DataTableToolbar<TData>({
  table,
  fetchParties,
  selectedBranch,
  setSelectedBranch,
  rolesData,
}: DataTableToolbarProps<TData>) {
  const [selectedRole, setSelectedRole] = useState<string>("");
  const [branchDropdownItems, setBranchDropdownItems] = useState<
    { label: string; value: string }[]
  >([]);
  const [searchField, setSearchField] = useState<string>("field");
  const [searchValue, setSearchValue] = useState<string>("");

  // Hardcoded list of branches (could be fetched from API as well)
  useEffect(() => {
    const storedBranches = sessionStorage.getItem("branches");
    if (storedBranches) {
      const parsedBranches = JSON.parse(storedBranches);
      const dropdownItems = [
        { label: "All", value: "" },
        ...parsedBranches.map((branch: { name: string; _id: string }) => ({
          label: branch.name,
          value: branch._id,
        })),
      ];
      setBranchDropdownItems(dropdownItems);
    }
  }, []);

  // const roleDropdownItems = [
  //   { label: "All Roles", value: "" },
  //   ...rolesData.map((role) => ({
  //     label: role.roleName,
  //     value: role.roleName,
  //   })),
  // ];
  const roleDropdownItems = [
    { label: "All Roles", value: "" },
    ...rolesData
      .filter(
        (role) =>
          role.allowedfor === "External User" || role.allowedfor === "Both"
      )
      .map((role) => ({
        label: role.roleName,
        value: role.roleName,
      })),
  ];

  useEffect(() => {
    if (selectedRole) {
      // When a specific role is selected, set searchField to "roleName"
      setSearchField("roleName");
      setSearchValue(selectedRole);
    } else {
      // When "All Roles" is selected, reset searchField to "firstName" and clear searchValue
      setSearchField("firstName");
      setSearchValue("");
    }
  }, [selectedRole]);

  const handleBranchChange = (branchId: string) => {
    setSelectedBranch(branchId === "" ? undefined : branchId);
    fetchParties(branchId === "" ? undefined : branchId);
  };

  // Handle search input change
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearchValue(value);
    table.getColumn(searchField)?.setFilterValue(value);
  };

  const handleClearSearch = () => {
    setSearchValue("");
    table.resetColumnFilters();
    fetchParties();
  };

  const handleFieldChange = (field: string) => {
    setSearchField(field);
    setSearchValue("");
    // Reset the filter value if the field changes
    table.getColumn(field)?.setFilterValue(searchValue);
    table.resetColumnFilters();
  };

  const dropdownItems = [
    { label: "Name", value: "firstName" },
    { label: "Email", value: "email" },
    { label: "Contact Number", value: "contactNo" },
    { label: "Role", value: "role_roleName" },
    { label: "NIC", value: "nic" },
  ];

  const searchFieldLabel =
    dropdownItems.find((item) => item.value === searchField)?.label || "field";

  return (
    <div className="flex items-center justify-between w-full gap-2">
      <div className="flex-1 space-x-2">
        <div className="flex flex-row items-center space-x-2">
          <BranchFieldDropdown
            selectedBranch={selectedBranch}
            onBranchChange={handleBranchChange}
            items={branchDropdownItems}
            buttonLabel={
              selectedBranch
                ? branchDropdownItems.find(
                    (item) => item.value === selectedBranch
                  )?.label || "All Branches"
                : "Branch"
            } // Show selected branch name
            dropdownLabel="Select Branch"
          />
          <SearchFieldDropdown
            onFieldChange={setSelectedRole}
            items={roleDropdownItems}
            buttonLabel={selectedRole || "Filter by Role"}
            dropdownLabel="Filter by Role"
            scrollable={true}
          />
        </div>
      </div>
      <div className="flex items-center justify-end flex-1 space-x-2">
        <div className="flex flex-row items-center space-x-2">
          <SearchBar
            // placeholder={`Search by ${currentSearchFieldLabel}`}
            placeholder={`Search by ${searchFieldLabel}`}
            value={searchValue}
            onChange={handleSearchChange}
            onClear={handleClearSearch}
          />
          <SearchFieldDropdown
            onFieldChange={handleFieldChange}
            items={dropdownItems}
          />
        </div>
      </div>
      <DownloadButton
        onClick={() => {
          /* Implement download logic here */
        }}
      />
      <FilterButton table={table} />
    </div>
  );
}
