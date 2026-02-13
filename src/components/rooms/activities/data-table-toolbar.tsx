import React, { useEffect } from 'react';
import { Table } from '@tanstack/react-table';
import { useDebounce } from 'use-debounce';
import SearchBar from '@/components/tableToolBar/SearchBar';
import { FilterButton } from '@/components/tableToolBar/FilterButton';
import SearchFieldDropdown from '@/components/tableToolBar/SearchFieldDropdown';

interface DataTableToolbarProps<TData> {
  table: Table<TData>;
  searchValue: string;
  setSearchValue: (value: string) => void;
  fetchActivities: () => void;
  searchField: string;
  setSearchField: (field: string) => void;
}

export function DataTableToolbar<TData>({
  table,
  searchValue,
  setSearchValue,
  fetchActivities,
  searchField,
  setSearchField,
}: DataTableToolbarProps<TData>) {
  const [debouncedSearchValue] = useDebounce(searchValue, 800);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(event.target.value);
  };

  const handleFieldChange = (field: string) => {
    setSearchField(field);
    setSearchValue('');
  };

  useEffect(() => {
    fetchActivities();
  }, [debouncedSearchValue, searchField]);

  const handleClearSearch = () => {
    setSearchValue('');
    table.resetColumnFilters();
    fetchActivities();
  };

  const dropdownItems = [
    { label: 'Activity ID', value: 'activityId' },
    { label: 'Activity Name', value: 'activityName' },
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
          <SearchFieldDropdown
            onFieldChange={handleFieldChange}
            items={dropdownItems}
            buttonLabel={currentSearchFieldLabel}
          />
        </div>
        <FilterButton table={table} />
      </div>
    </div>
  );
}