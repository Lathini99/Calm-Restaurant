import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table';
import * as React from 'react';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

import { DataTableToolbar } from './data-table-toolbar';
import AddNewButton from '@/components/tableToolBar/AddNewButton';
import Pagination from '@/components/table/Pagination';
import { RoleProps } from '@/types';

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  rolesData: RoleProps[];
  setPage: (page: number) => void;
  totalPages: number;
  fetchUsers: () => Promise<void>;
  searchValue: string;
  setSearchValue: (value: string) => void;
  searchField: string;
  setSearchField: (value: string) => void;
  selectedBranch?: string | undefined;
  setSelectedBranch: (branchId: string | undefined) => void;
  totalUsers?: number;
  currentPage: number;
}

export function DataTable<TData, TValue>({
  columns,
  data,
  setPage,
  currentPage,
  totalPages,
  fetchUsers,
  searchField,
  setSearchField,
  searchValue,
  setSearchValue,
  totalUsers,
  rolesData,
  selectedBranch,
  setSelectedBranch,
}: DataTableProps<TData, TValue>) {
  const [rowSelection, setRowSelection] = React.useState({});
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      columnVisibility,
      rowSelection,
      columnFilters,
    },

    enableRowSelection: true,
    onRowSelectionChange: setRowSelection,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    meta: {
      fetchUsers,
    },
  });

  return (
    <div className="space-y-4">
      <div className="flex justify-end gap-2">
        <DataTableToolbar
          table={table}
          searchValue={searchValue}
          setSearchValue={setSearchValue}
          searchField={searchField}
          setSearchField={setSearchField}
          fetchUsers={fetchUsers}
          rolesData={rolesData}
          selectedBranch={selectedBranch}
          setSelectedBranch={setSelectedBranch}
        />
        {/* <AddNewButton modalContent={<User fetchUsers={fetchUsers} />} /> */}
        <AddNewButton navigateTo="/user/add-new" />
      </div>
      <div className="rounded-md border border-[#E8F1FD] p-[1px]">
        <Table className="text-nowrap">
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && 'selected'}
                  className="text-black font-inter"
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center font-inter"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <Pagination<TData>
        table={table}
        totalPages={totalPages}
        currentPage={currentPage}
        setPage={setPage}
        totalActivities={totalUsers}
        onPageChange={setPage}
      />
    </div>
  );
}
