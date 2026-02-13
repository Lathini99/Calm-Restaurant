import React, { useEffect, useState } from "react";
import { Table } from "@tanstack/react-table";
// import { useDebounce } from "use-debounce";
import SearchBar from "@/components/tableToolBar/SearchBar";
import { FilterButton } from "@/components/tableToolBar/FilterButton";
import BranchFieldDropdown from "../tableToolBar/BranchFieldDropdown";
import SearchFieldDropdown from "../tableToolBar/SearchFieldDropdown";

interface DataTableToolbarProps<TData> {
  table: Table<TData>;
  searchValue: string;
  setSearchValue: (value: string) => void;
  searchField: string;
  setSearchField: (field: string) => void;
  fetchCoupons: (branchIds?: string[] | string) => void;
  selectedBranch: string | undefined;
  setSelectedBranch: (branchId: string | undefined) => void;
}

export function DataTableToolbar<TData>({
  table,
  fetchCoupons,
  selectedBranch,
  setSelectedBranch,
}: DataTableToolbarProps<TData>) {
  // const [debouncedSearchValue] = useDebounce(searchValue, 800);
  const isFiltered = table.getState().columnFilters.length > 0;
  const [branchDropdownItems, setBranchDropdownItems] = useState<
    { label: string; value: string }[]
  >([]);
  const [searchField, setSearchField] = useState<string>("field");
  const [searchValue, setSearchValue] = useState<string>("");

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearchValue(value);
    table.getColumn(searchField)?.setFilterValue(value);
  };

  // useEffect(() => {
  //   // Apply the column filter when debounced search value or searchField changes
  //   if (debouncedSearchValue) {
  //     table.getColumn(searchField)?.setFilterValue(debouncedSearchValue);
  //   } else {
  //     table.resetColumnFilters();
  //   }
  //   fetchCoupons();
  // }, [debouncedSearchValue, searchField]);

  useEffect(() => {
    // Apply the column filter when debounced search value or searchField changes
    if (selectedBranch) {
      fetchCoupons(selectedBranch); // Pass both search and branch filters
    } else {
      fetchCoupons(); // No filters applied
    }
  }, [selectedBranch]);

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

  const handleBranchChange = (branchId: string) => {
    setSelectedBranch(branchId === "" ? undefined : branchId);
    fetchCoupons(branchId === "" ? undefined : branchId);
  };

  const handleClearSearch = () => {
    setSearchValue("");
    table.resetColumnFilters();
    fetchCoupons();
  };

  const handleFieldChange = (field: string) => {
    setSearchField(field);
    setSearchValue("");
    // Reset the filter value if the field changes
    table.getColumn(field)?.setFilterValue(searchValue);
    table.resetColumnFilters();
  };

  const dropdownItems = [
    { label: "Coupon Code", value: "couponCode" },
    { label: "Cupon Name", value: "couponName" },
  ];

  const searchFieldLabel =
    dropdownItems.find((item) => item.value === searchField)?.label || "field";

  return (
    <div className="flex items-center justify-between w-full gap-2">
      <div className="flex items-center flex-1 space-x-2">
        <div className="flex flex-row items-center w-full space-x-2">
          <div className="flex justify-between w-full">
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
              }
              dropdownLabel="Select Branch"
            />
            <div className="flex space-x-2">
              <SearchBar
                placeholder={`Search by ${searchFieldLabel}`}
                value={searchValue}
                onChange={handleSearchChange}
                onClear={handleClearSearch}
                isFiltered={isFiltered}
              />
              <SearchFieldDropdown
                onFieldChange={handleFieldChange}
                items={dropdownItems}
              />
            </div>
          </div>
        </div>
        <div className="pr-2">
          <FilterButton table={table} />
        </div>
      </div>
    </div>
  );
}
