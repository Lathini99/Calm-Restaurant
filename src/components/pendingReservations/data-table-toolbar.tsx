import { ToolBarCalendarForm } from "@/components/tableToolBar/Calendar";
import { Table } from "@tanstack/react-table";
import { endOfDay, startOfDay } from "date-fns";
import { useCallback, useEffect, useState } from "react";
import ClearButton from "../tableToolBar/ClearButton";
import { FilterButton } from "../tableToolBar/FilterButton";
import SearchBar from "../tableToolBar/SearchBar";
import { useDebounce } from "use-debounce";
import BranchFieldDropdown from "../tableToolBar/BranchFieldDropdown";
import SearchFieldDropdown from "../tableToolBar/SearchFieldDropdown";

interface DataTableToolbarProps<TData> {
  table: Table<TData>;
  searchValue: string;
  setSearchValue: (value: string) => void;
  fetchPendingReservations: () => void;
  searchField: string;
  setSearchField: (field: string) => void;
}

export function DataTableToolbar<TData>({
  table,
  searchValue,
  setSearchValue,
  fetchPendingReservations,
}: // searchField,
DataTableToolbarProps<TData>) {
  const [, setSelectedDate] = useState<Date | undefined>(undefined);
  const [debouncedSearchValue] = useDebounce(searchValue, 800);
  const [clearDate, setClearDate] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState<string>("");
  const [searchField, setSearchField] = useState<string>("field");

  // Handle search input change
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    console.log("searchtest");
    setSearchValue(event.target.value);
    console.log("searchtestafter", setSearchValue);
  };

  useEffect(() => {
    // Fetch reservations when debounced search value or search field changes
    fetchPendingReservations();
  }, [debouncedSearchValue, searchField]);

  // Clear the search value and column filters when clearing the search
  const handleClearSearch = () => {
    setSearchValue("");
    table.resetColumnFilters();
    fetchPendingReservations();
  };

  // Handle date change (selected from the calendar)
  const handleDateChange = useCallback(
    (date: Date | undefined) => {
      setSelectedDate(date); // Set selected date
      if (date) {
        const startOfDayISO = startOfDay(date).toISOString();
        const endOfDayISO = endOfDay(date).toISOString();

        // Apply date filter on 'checkIn' column
        table.getColumn("checkIn")?.setFilterValue({
          gte: startOfDayISO,
          lte: endOfDayISO,
        });
      } else {
        // Clear date filter if no date is selected
        table.getColumn("checkIn")?.setFilterValue(undefined);
      }
    },
    [table]
  );

  // Reset everything (search value, date, column filters)
  const handleResetAll = () => {
    setSearchValue(""); // Reset search value
    table.resetColumnFilters(); // Reset column filters

    // Clear date filters and the state for date selection
    table.getColumn("checkIn")?.setFilterValue(undefined);
    setClearDate(true); // Trigger date reset in the ToolBarCalendarForm component
    setTimeout(() => setClearDate(false), 0); // Reset the clearDate state immediately after

    fetchPendingReservations(); // Optionally refetch the data after reset
  };

  const handleBranchChange = (branch: string) => {
    setSelectedBranch(branch);
    fetchPendingReservations(); // You can refetch customers based on branch selection
  };

  const branchDropdownItems = [
    { label: "Matara", value: "Matara" },
    { label: "Galle", value: "Galle" },
    { label: "Weligama", value: "Weligama" },
  ];

  const handleFieldChange = (field: string) => {
    setSearchField(field);
    setSearchValue("");
    // Reset the filter value if the field changes
    table.getColumn(field)?.setFilterValue(searchValue);
  };

  const dropdownItems = [
    { label: "Name", value: "customerName" },
    { label: "No Customer", value: "customerNo" },
    { label: "Contact Number", value: "contactNo" },
    { label: "Order Type", value: "orderType" },
    { label: "Location", value: "location" },
  ];

  const searchFieldLabel =
    dropdownItems.find((item) => item.value === searchField)?.label || "field";

  return (
    <div className="flex items-center justify-between gap-2 w-full">
      <div className="flex flex-1 items-center space-x-2 justify-between">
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
            buttonLabel={selectedBranch || "Branch"} // Show selected branch or default 'Branch'
            dropdownLabel="Select Branch"
          />
        </div>
        <div className="flex space-x-2">
          {/* Pass clearDate to the ToolBarCalendarForm to trigger calendar reset */}
          <ToolBarCalendarForm
            onDateChange={handleDateChange}
            clearDate={clearDate}
          />
          <div className="flex flex-row items-center space-x-2">
            <SearchBar
              placeholder={`Search by ${searchFieldLabel}`}
              value={searchValue}
              onChange={handleSearchChange}
              onClear={handleClearSearch} // Clear search field on clear
            />
            <SearchFieldDropdown
              onFieldChange={handleFieldChange}
              items={dropdownItems}
            />
          </div>
        </div>
      </div>
      {/* Filter and Clear buttons */}
      <FilterButton table={table} />
      <ClearButton onClick={handleResetAll} /> {/* Calls the reset handler */}
    </div>
  );
}
