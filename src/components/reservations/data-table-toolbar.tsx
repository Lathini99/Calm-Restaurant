import { Table } from "@tanstack/react-table";
import { useEffect, useState } from "react";
import DownloadButton from "../tableToolBar/DownloadReportButton";
import { FilterButton } from "../tableToolBar/FilterButton";
import SearchBar from "../tableToolBar/SearchBar";
import SearchFieldDropdown from "../tableToolBar/SearchFieldDropdown";
import BranchFieldDropdown from "../tableToolBar/BranchFieldDropdown";

import { ReservationProps } from "@/types";

interface DataTableToolbarProps<TData> {
  table: Table<TData>;
  resStatus: ReservationProps[];
}

export function DataTableToolbar<TData>({
  table,
  // resStatus,
}: DataTableToolbarProps<TData>) {
  const [searchField, setSearchField] = useState<string>("firstName");
  const [searchValue, setSearchValue] = useState<string>("");
  const [selectedStatus, setSelectedStatus] = useState<string>("");
  const [selectedBranch, setSelectedBranch] = useState<string | undefined>(
    undefined
  );
  const [branchDropdownItems, setBranchDropdownItems] = useState<
    { label: string; value: string }[]
  >([]);

  const formatStatus = (status: string) =>
    status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();

  // const statusDropdownItems1 = [
  //   { label: "All Status", value: "" },
  //   ...resStatus.map((status) => ({
  //     label: formatStatus(status.statusName),
  //     value: status.statusName,
  //   })),
  // ];

  // const statusDropdownItems = [
  //   { label: "All Status", value: "" }, // To reset filter
  //   { label: "Pending", value: "Pending" },
  //   { label: "Complete", value: "Complete" },
  //   { label: "Cancel", value: "Cancel" },
  //   { label: "Active", value: "Active" },
  // ];

  const statusDropdownItems = [
    { label: "All Status", value: "" }, // To reset filter
    { label: "Pending", value: "Pending" },
    { label: "Delivery", value: "Delivery" },
    { label: "Processing", value: "Processing" },
    { label: "Complete", value: "Complete" },
  ];
  
  const statusButtonLabel = selectedStatus
    ? formatStatus(selectedStatus)
    : "Filter by Status";

  // Fetch branches from session storage and set dropdown items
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

  // Handle status selection
  useEffect(() => {
    if (selectedStatus) {
      table.getColumn("orderStatus")?.setFilterValue(selectedStatus);
    } else {
      table.getColumn("orderStatus")?.setFilterValue("");
    }
  }, [selectedStatus, table]);

  // Handle field selection
  const handleFieldChange = (field: string) => {
    setSearchField(field);
    setSearchValue("");
    table.getColumn(field)?.setFilterValue(searchValue);
    table.resetColumnFilters();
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
    table.resetColumnVisibility();
  };

  const handleDownload = () => {
    // Implement download logic here
  };

  // Handle branch change
  const handleBranchChange = (branch: string) => {
    setSelectedBranch(branch === "" ? undefined : branch);
    // Fetch data for the selected branch (if necessary)
  };

  const dropdownItems = [
    { label: "Order ID", value: "orderId" },
    { label: "Customer Name", value: "customer_firstName" },
    { label: "Order Type", value: "orderType" },
    { label: "Location", value: "location" },
  ];

  // Find the label for the current search field
  const searchFieldLabel =
    dropdownItems.find((item) => item.value === searchField)?.label || "field";

  return (
    <div className="flex items-center justify-between w-full gap-2">
      <div className="flex-1 space-x-2">
        <div className="flex flex-row items-center space-x-2">
          <SearchFieldDropdown
            onFieldChange={setSelectedStatus}
            items={statusDropdownItems} // Pass the status items here
            buttonLabel={statusButtonLabel} // Show formatted selected status
            dropdownLabel="Filter by Status"
          />

          <BranchFieldDropdown
            selectedBranch={selectedBranch}
            onBranchChange={handleBranchChange} // Pass branch change handler
            items={branchDropdownItems} // Pass branch items dynamically
            buttonLabel={
              selectedBranch
                ? branchDropdownItems.find(
                    (item) => item.value === selectedBranch
                  )?.label || "Branch"
                : "Branch"
            }
            dropdownLabel="Select Branch"
          />
        </div>
      </div>
      <div className="flex items-center justify-end flex-1 space-x-2">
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
      <DownloadButton onClick={handleDownload} />
      <FilterButton table={table} />
    </div>
  );
}
