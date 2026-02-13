import { useEffect, useState } from "react";
import { Table } from "@tanstack/react-table";
import { FilterButton } from "@/components/tableToolBar/FilterButton";
import SearchBar from "@/components/tableToolBar/SearchBar";
import BranchFieldDropdown from "@/components/tableToolBar/BranchFieldDropdown";
import SearchFieldDropdown from "@/components/tableToolBar/SearchFieldDropdown";
// import SearchFieldDropdown from '@/components/tableToolBar/SearchFieldDropdown';

interface DataTableToolbarProps<TData> {
  table: Table<TData>;
  searchValue: string;
  setSearchValue: (value: string) => void;
  fetchMenuCategories: (branchIds?: string[] | string) => void;
  searchField: string;
  setSearchField: (field: string) => void;
  selectedBranch: string | undefined;
  setSelectedBranch: (branchId: string | undefined) => void;
}

export function DataTableToolbar<TData>({
  table,
  // searchValue,
  // setSearchValue,
  fetchMenuCategories,
  selectedBranch,
  setSelectedBranch,
}: DataTableToolbarProps<TData>) {
  // const [debouncedSearchValue] = useDebounce(searchValue, 800);
  const [branchDropdownItems, setBranchDropdownItems] = useState<
    { label: string; value: string }[]
  >([]);
  const [selectedBranchLabel, setSelectedBranchLabel] =
    useState<string>("Branch");

  const [searchField, setSearchField] = useState<string>("field");
  const [searchValue, setSearchValue] = useState<string>("");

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

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearchValue(value);
    table.getColumn(searchField)?.setFilterValue(value);
  };

  const handleBranchChange = (branchId: string) => {
    setSelectedBranch(branchId === "" ? undefined : branchId);
    const branchLabel =
      branchId === ""
        ? "Branch"
        : branchDropdownItems.find((item) => item.value === branchId)?.label ||
          "Branch";
    setSelectedBranchLabel(branchLabel);
    fetchMenuCategories(branchId === "" ? undefined : branchId);
  };

  const handleClearSearch = () => {
    setSearchValue("");
    table.resetColumnFilters();
    fetchMenuCategories();
  };

  const handleFieldChange = (field: string) => {
    setSearchField(field);
    setSearchValue("");
    // Reset the filter value if the field changes
    table.getColumn(field)?.setFilterValue(searchValue);
    table.resetColumnFilters();
  };

  const dropdownItems = [
    { label: "Category ID", value: "categoryId" },
    { label: "Food Name", value: "categoryName" },
    { label: "Description", value: "description" },
    // { label: 'Tag', value: 'tag' },
  ];

  const searchFieldLabel =
    dropdownItems.find((item) => item.value === searchField)?.label || "field";

  return (
    <div className="flex items-center justify-between w-full gap-2">
      <div className="flex items-center justify-between flex-1 space-x-2">
        <div className="flex flex-row items-center space-x-2">
          {/* <SearchFieldDropdown
            onFieldChange={handleFieldChange}
            items={dropdownItems}
            buttonLabel={currentSearchFieldLabel}
            dropdownLabel="Search By"
          /> */}
          <BranchFieldDropdown
            selectedBranch={selectedBranch}
            onBranchChange={handleBranchChange} // Pass branch change handler
            items={branchDropdownItems} // Pass branch items
            buttonLabel={selectedBranchLabel}
            dropdownLabel="Select Branch"
          />
        </div>
        <div className="flex flex-row items-center space-x-2">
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
      </div>
      <FilterButton table={table} />
    </div>
  );
}
