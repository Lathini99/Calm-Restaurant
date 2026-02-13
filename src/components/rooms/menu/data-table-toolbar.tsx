import { useEffect, useState } from "react";
import { Table } from "@tanstack/react-table";
import SearchBar from "@/components/tableToolBar/SearchBar";
import SearchFieldDropdown from "@/components/tableToolBar/SearchFieldDropdown";
import { FilterButton } from "@/components/tableToolBar/FilterButton";
import DownloadButton from "@/components/tableToolBar/DownloadReportButton";
import BranchFieldDropdown from "@/components/tableToolBar/BranchFieldDropdown";

interface DataTableToolbarProps<TData> {
  table: Table<TData>;
  searchField: string;
  setSearchField: (field: string) => void;
  searchValue: string;
  setSearchValue: (value: string) => void;
  fetchMenus: (branchIds?: string[] | string) => void;
  selectedBranch: string | undefined;
  setSelectedBranch: (branchId: string | undefined) => void;
  selectedMenuType: string;
  setSelectedMenuType: (menuType: string) => void;
}

export function DataTableToolbar<TData>({
  table,
  // searchValue,
  // setSearchValue,
  fetchMenus,
  selectedBranch,
  setSelectedBranch,
  selectedMenuType,
  setSelectedMenuType,
}: DataTableToolbarProps<TData>) {
  const [branchDropdownItems, setBranchDropdownItems] = useState<
    { label: string; value: string }[]
  >([]);
  const [searchField, setSearchField] = useState<string>("field");
  const [searchValue, setSearchValue] = useState<string>("");

  const menuTypeDropdownItems = [
    { label: "All Types", value: "" },
    { label: "Our Special", value: "Our Special" },
    { label: "Today Special", value: "Today Special" },
    { label: "Featured Special", value: "Featured Special" },
  ];

  // Fetch branches from session storage and prepend "All" option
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

  const handleMenuTypeChange = (menuType: string) => {
    setSelectedMenuType(menuType);
    table.getColumn("menuType")?.setFilterValue(menuType);
  };

  const handleBranchChange = (branchId: string) => {
    setSelectedBranch(branchId === "" ? undefined : branchId);
    fetchMenus(branchId === "" ? undefined : branchId);
  };

  // Handle search input change
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearchValue(value);
    table.getColumn(searchField)?.setFilterValue(value);
  };

  useEffect(() => {
    fetchMenus();
  }, []);

  const handleClearSearch = () => {
    setSearchValue("");
    table.resetColumnFilters();
    fetchMenus();
  };

  const handleFieldChange = (field: string) => {
    setSearchField(field);
    setSearchValue("");
    // Reset the filter value if the field changes
    table.getColumn(field)?.setFilterValue(searchValue);
    table.resetColumnFilters();
  };

  const dropdownItems = [
    { label: "Menu ID", value: "menuId" },
    { label: "Food Name", value: "foodName" },
    { label: "Category", value: "category_categoryName" },
    { label: "Menu Type", value: "menuType" },
  ];

  const searchFieldLabel =
    dropdownItems.find((item) => item.value === searchField)?.label || "field";

  return (
    <div className="flex items-center justify-between w-full gap-2">
      <div className="flex-1 space-x-2">
        <div className="flex flex-row items-center space-x-2">
          <SearchFieldDropdown
            onFieldChange={handleMenuTypeChange}
            items={menuTypeDropdownItems}
            buttonLabel={
              selectedMenuType
                ? menuTypeDropdownItems.find(
                    (item) => item.value === selectedMenuType
                  )?.label || "All Menu Types"
                : "Menu Type"
            }
            dropdownLabel="Filter by Menu Type"
          />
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
        </div>
      </div>
      <div className="flex items-center justify-end flex-1 space-x-2">
        <div className="flex flex-row w-72 items-center space-x-2">
          <SearchBar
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
        <DownloadButton
          onClick={() => {
            /* Implement download logic here */
          }}
        />
        <FilterButton table={table} />
      </div>
    </div>
  );
}
