import { useState, useEffect } from 'react';
import { Table } from '@tanstack/react-table';
import { useDebounce } from 'use-debounce';

import SearchBar from '@/components/tableToolBar/SearchBar';
import SearchFieldDropdown from '@/components/tableToolBar/SearchFieldDropdown';
import DownloadButton from '@/components/tableToolBar/DownloadReportButton';
import { FilterButton } from '@/components/tableToolBar/FilterButton';

interface DataTableToolbarProps<TData> {
  table: Table<TData>;
}

export function DataTableToolbar<TData>({
  table,
}: DataTableToolbarProps<TData>) {
  const [searchField, setSearchField] = useState<string>('year');
  const [searchValue, setSearchValue] = useState<string>('');
  const [debouncedSearchValue] = useDebounce(searchValue, 800);

  // Handle field selection
  const handleFieldChange = (field: string) => {
    setSearchField(field);
    setSearchValue('');  // Clear the search input value
    table.getColumn(field)?.setFilterValue(''); // Reset the filter in the table
  };

  // Handle search input change
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(event.target.value);
  };

  // Apply the debounced search value to the filter
  useEffect(() => {
    table.getColumn(searchField)?.setFilterValue(debouncedSearchValue);
  }, [debouncedSearchValue, searchField, table]);

  const handleClearSearch = () => {
    setSearchValue('');
    table.resetColumnFilters();
  };

  const handleDownload = () => {
    // Implement download logic here
  };



  const dropdownItems = [
    { label: ' Year', value: 'year' },
    { label: 'Customer Name', value: 'customer_firstName' },
    { label: 'Month', value: 'month' },
    { label: 'Date of Sales', value: 'dateOfSale' },
    { label: 'Check In Date', value: 'description' },
    { label: 'Description', value: 'checkOut' },


  ];


  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex flex-1 items-center space-x-2">
        <div className="flex flex-row items-center space-x-2">
          <SearchBar
            placeholder={`Search by ${searchField}`}
            value={searchValue}
            onChange={handleSearchChange}
            onClear={handleClearSearch}
          />
          <div>
            <SearchFieldDropdown
              onFieldChange={handleFieldChange}
              items={dropdownItems}
            />
          </div>
        </div>
      </div>
      <DownloadButton onClick={handleDownload} />
      <FilterButton table={table} />
    </div>
  );
}
