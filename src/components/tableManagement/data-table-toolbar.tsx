import { useEffect, useState } from "react";
import { Table } from "@tanstack/react-table";
import SearchBar from "@/components/tableToolBar/SearchBar";
import { FilterButton } from "@/components/tableToolBar/FilterButton";
import DownloadButton from "@/components/tableToolBar/DownloadReportButton";
import BranchFieldDropdown from "@/components/tableToolBar/BranchFieldDropdown";
import SearchFieldDropdown from "../tableToolBar/SearchFieldDropdown";

interface DataTableToolbarProps<TData> {
  table: Table<TData>;
  searchValue: string;
  setSearchValue: (value: string) => void;
  searchField: string;
  setSearchField: (field: string) => void;
  fetchTables: (branchIds?: string[] | string) => void; // Ensure fetchTables is properly passed
  selectedBranch: string | undefined;
  setSelectedBranch: (branchId: string | undefined) => void;
}

export function DataTableToolbar<TData>({
  table,
  fetchTables,
  selectedBranch,
  setSelectedBranch,
}: DataTableToolbarProps<TData>) {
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

  const handleBranchChange = (branchId: string) => {
    setSelectedBranch(branchId === "" ? undefined : branchId);
    const branchLabel =
      branchId === ""
        ? "Branch"
        : branchDropdownItems.find((item) => item.value === branchId)?.label ||
          "Branch";
    setSelectedBranchLabel(branchLabel);
    fetchTables(branchId === "" ? undefined : branchId);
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
    fetchTables();
  };

  const handleFieldChange = (field: string) => {
    setSearchField(field);
    setSearchValue("");
    // Reset the filter value if the field changes
    table.getColumn(field)?.setFilterValue(searchValue);
    table.resetColumnFilters();
  };

  const dropdownItems = [
    { label: "Table Id", value: "tableId" },
    { label: "Table Name", value: "tableName" },
    { label: "Table No", value: "tableNo" },
    { label: "Table Status", value: "tableStatus" },
    { label: "Table Head Count", value: "tableHeadCount" },
  ];

  const searchFieldLabel =
    dropdownItems.find((item) => item.value === searchField)?.label || "field";

  return (
    <div className="flex items-center justify-between w-full gap-2">
      <div className="flex-1 space-x-2">
        <div className="flex flex-row items-center space-x-2">
          {/* Branch Dropdown */}
          <BranchFieldDropdown
            selectedBranch={selectedBranch}
            onBranchChange={handleBranchChange}
            items={branchDropdownItems}
            // buttonLabel={
            //   selectedBranch
            //     ? branchDropdownItems.find(
            //         (item) => item.value === selectedBranch
            //       )?.label || 'All Branches'
            //     : 'Branch'
            // }
            buttonLabel={selectedBranchLabel}
            dropdownLabel="Select Branch"
          />
        </div>
      </div>

      <div className="flex items-center justify-end flex-1 space-x-2">
        <div className="flex flex-row items-center space-x-2">
          {/* Search Bar */}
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

          {/* Download Button */}
          <DownloadButton
            onClick={() => {
              // Implement download logic here
              console.log("Download button clicked");
            }}
          />

          {/* Filter Button */}
          <FilterButton table={table} />
        </div>
      </div>
    </div>
  );
}
