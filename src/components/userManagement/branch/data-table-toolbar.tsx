import { useState } from "react";
import { Table } from "@tanstack/react-table";
import SearchBar from "@/components/tableToolBar/SearchBar";
import { FilterButton } from "@/components/tableToolBar/FilterButton";
import DownloadButton from "@/components/tableToolBar/DownloadReportButton";
import SearchFieldDropdown from "@/components/tableToolBar/SearchFieldDropdown";
// import DownloadButton from '@/components/tableToolBar/DownloadReportButton';

interface DataTableToolbarProps<TData> {
  table: Table<TData>;
  searchValue: string;
  setSearchValue: (value: string) => void;
  fetchBranches?: () => Promise<void>; // Make it optional
  searchField: string;
  setSearchField: (field: string) => void;
}

export function DataTableToolbar<TData>({
  table,
  fetchBranches,
}: DataTableToolbarProps<TData>) {

  const [searchField, setSearchField] = useState<string>("field");
  const [searchValue, setSearchValue] = useState<string>("");

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearchValue(value);
    table.getColumn(searchField)?.setFilterValue(value);
  };

  const handleClearSearch = () => {
    setSearchValue("");
    table.resetColumnFilters();
    if (fetchBranches) {
      fetchBranches(); // Call only if defined
    }
  };

  const handleFieldChange = (field: string) => {
    setSearchField(field);
    setSearchValue("");
    // Reset the filter value if the field changes
    table.getColumn(field)?.setFilterValue(searchValue);
    table.resetColumnFilters();
  };

  const dropdownItems = [
    { label: "Name", value: "branchName" },
    { label: "Branch Code", value: "_id" },
  ];

  const searchFieldLabel =
    dropdownItems.find((item) => item.value === searchField)?.label || "field";

  return (
    <div className="flex items-center justify-between gap-2">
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
      <DownloadButton onClick={() => {}} />
      <FilterButton table={table} />
    </div>
  );
}
