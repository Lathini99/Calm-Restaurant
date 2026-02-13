import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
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
import React from 'react';
import AddNewButton from '../tableToolBar/AddNewButton';
import { DataTableToolbar } from './data-table-toolbar';
import Pagination from '@/components/table/Pagination';

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  totalPages: number;
  currentPage: number;
  setPage: (page: number) => void;
  totalTables?: number;
  fetchTables: () => Promise<void>;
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
  currentPage,
  setPage,
  totalPages,
  totalTables,
  fetchTables,
  searchField,
  setSearchField,
  searchValue,
  setSearchValue,
  selectedBranch,
  setSelectedBranch,
}: DataTableProps<TData, TValue>) {
  // const { user } = useAuthStore();
  // const isAdmin = user?.role.role === 'Admin'
  const [rowSelection, setRowSelection] = React.useState({});
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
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
      fetchTables,
    },
  });

  return (
    <div className="space-y-4">
      <div className="flex justify-end gap-2">
        <DataTableToolbar
          table={table}
          searchValue={searchValue}
          setSearchValue={setSearchValue}
          fetchTables={fetchTables}
          selectedBranch={selectedBranch}
          setSelectedBranch={setSelectedBranch}
          searchField={searchField}
          setSearchField={setSearchField}
        />
        <AddNewButton navigateTo="/table-management/add-new" />
      </div>
      <div className="rounded-md border p-[2px]">
        <Table className="">
          <TableHeader className="text-nowrap">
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
                  className="text-black"
                  // onClick={() => renderData(row.original)}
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
        totalActivities={totalTables}
        onPageChange={setPage}
      />
    </div>
  );
}
