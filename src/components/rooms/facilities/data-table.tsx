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
// import { DataTablePagination } from './data-table-pagination';
import { DataTableToolbar } from './data-table-toolbar';
// import { useNavigate } from 'react-router-dom';
// import { useAuthStore } from '@/store/authStore';
import AddNewButton from '@/components/tableToolBar/AddNewButton';
import Pagination from '@/components/table/Pagination';
// import Facility from '@/pages/roomManagement/facilities/Facility';

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  totalPages: number;
  currentPage: number;
  setPage: (page: number) => void;
  totalFacilities?: number;
  fetchFacilities: () => Promise<void>;
  searchValue: string;
  setSearchValue: (value: string) => void;
  searchField: string;
  setSearchField: (value: string) => void;
}

export function DataTable<TData, TValue>({
  columns,
  data,
  totalPages,
  currentPage,
  setPage,
  totalFacilities,
  fetchFacilities,
  searchField,
  setSearchField,
  searchValue,
  setSearchValue,
}: DataTableProps<TData, TValue>) {
  // const { user } = useAuthStore();
  // const isAdmin = user?.role.role === 'Admin'
  // const navigate = useNavigate();
  const [rowSelection, setRowSelection] = React.useState({});
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  const [sorting, setSorting] = React.useState<SortingState>([]);

  // const handlePageChange = (page: number) => {
  //   setPage(page);
  //   if (fetchFacilities) {
  //     fetchFacilities();
  //   }
  // };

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
      fetchFacilities,
    },
  });

  return (
    <div className="space-y-4">
      <div className="flex justify-end gap-2">
        <DataTableToolbar
          table={table}
          fetchFacilities={fetchFacilities}
          searchField={searchField}
          setSearchField={setSearchField}
          searchValue={searchValue}
          setSearchValue={setSearchValue}
        />
        <AddNewButton modalContent={<></>} />
      </div>
      <div className="rounded-md border p-[2px]">
        <Table className="text-nowrap font-inter ">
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
                  className="cursor-pointer text-black"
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
                  className="h-24 text-center"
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
        setPage={setPage!}
        totalActivities={totalFacilities}
        onPageChange={setPage}
      />
    </div>
  );
}
