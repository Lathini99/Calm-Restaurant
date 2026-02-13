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
import Pagination from '@/components/table/Pagination';
import { DataTableToolbar } from './data-table-toolbar';
import AddNewButton from '@/components/tableToolBar/AddNewButton';
import CouponPage from '@/pages/coupon/Coupon';

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  totalPages: number;
  currentPage: number;
  setPage: (page: number) => void;
  totalCoupons?: number;
  fetchCoupons: () => Promise<void>;
  searchValue: string;
  setSearchValue: (value: string) => void;
  searchField: string;
  setSearchField: (value: string) => void;
  selectedBranch?: string | undefined;
  setSelectedBranch: (branchId: string | undefined) => void;

}

export function DataTable<TData, TValue>({
  columns,
  data,
  totalPages,
  currentPage,
  setPage,
  fetchCoupons,
  searchField,
  setSearchField,
  searchValue,
  setSearchValue,
  selectedBranch,
  setSelectedBranch,
}: DataTableProps<TData, TValue>) {
  const [rowSelection, setRowSelection] = React.useState({});
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
  const [sorting, setSorting] = React.useState<SortingState>([]);

  const table = useReactTable<TData>({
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
      fetchCoupons,  // This ensures the coupons are fetched after any action
    },
  });

  return (
    <div className="space-y-4">
      {/* Data Table and Toolbar */}
      <div className="flex justify-end gap-2">
        <DataTableToolbar
          table={table}
          searchValue={searchValue}
          setSearchValue={setSearchValue}
          fetchCoupons={fetchCoupons}
          searchField={searchField}
          setSearchField={setSearchField}
          selectedBranch={selectedBranch}
          setSelectedBranch={setSelectedBranch}
        />
        <AddNewButton
          modalContent={<CouponPage fetchCoupons={fetchCoupons} />}
        />
      </div>
      {/* Table */}
      <div className="rounded-md border border-[#E8F1FD] p-[1px]">
        <Table className="text-nowrap font-inter ">
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id} data-state={row.getIsSelected() && 'selected'}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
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
        totalActivities={data?.length || 0}
        onPageChange={setPage}
      />
    </div>
  );
}
