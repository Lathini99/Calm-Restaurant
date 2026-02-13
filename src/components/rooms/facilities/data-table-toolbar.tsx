import {  useEffect } from 'react';
import { Table } from '@tanstack/react-table';
import { useDebounce } from 'use-debounce';
import SearchBar from '@/components/tableToolBar/SearchBar';
import SearchFieldDropdown from '@/components/tableToolBar/SearchFieldDropdown';
import { FilterButton } from '@/components/tableToolBar/FilterButton';

interface DataTableToolbarProps<TData> {
  table: Table<TData>;
  searchField: string;
  setSearchField: (field: string) => void;
  searchValue: string;
  setSearchValue: (value: string) => void;
  fetchFacilities: () => void;
}

export function DataTableToolbar<TData>({
  table,
  searchValue,
  setSearchValue,
  fetchFacilities,
  searchField,
  setSearchField,
}: DataTableToolbarProps<TData>) {
  const [debouncedSearchValue] = useDebounce(searchValue, 800); 

  // Handle field selection
  const handleFieldChange = (field: string) => {
    setSearchField(field);
    setSearchValue('');
  };

  // Handle search input change
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(event.target.value);
  };

  // Apply the debounced search value to the filter
  useEffect(() => {
    fetchFacilities();
  }, [debouncedSearchValue, searchField]);

  const handleClearSearch = () => {
    setSearchValue('');
    table.resetColumnFilters();
    fetchFacilities();
  };


  const dropdownItems = [
    { label: 'Facility ID', value: 'facilityId' },
    { label: 'Facility Name', value: 'facilityName' },
  ];

  const currentSearchFieldLabel = dropdownItems.find(item => item.value === searchField)?.label || searchField;


  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex flex-1 items-center space-x-2">
        <div className="flex flex-row items-center space-x-2">
          <SearchBar
            placeholder={`Search by ${currentSearchFieldLabel}`}
            value={searchValue}
            onChange={handleSearchChange}
            onClear={handleClearSearch}
          />
          <div>
            <SearchFieldDropdown
             onFieldChange={handleFieldChange}
             items={dropdownItems}
             buttonLabel={currentSearchFieldLabel}
            />
          </div>
        </div>
      </div>
      <FilterButton table={table} />
    </div>
  );
}
