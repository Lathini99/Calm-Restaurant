import {
  ColumnDef,
  ColumnFiltersState,
  Row,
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
import { PendingReservations } from '@/types';
// import { useNavigate } from 'react-router-dom';

// import { useAuthStore } from '@/store/authStore';

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];

  totalPages: number;
  currentPage: number;
  setPage: (page: number) => void;
  totalPendingReservations?: number;
  fetchPendingReservations: () => Promise<void>;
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
  totalPendingReservations,
  fetchPendingReservations,
  searchField,
  setSearchField,
  searchValue,
  setSearchValue
}: DataTableProps<TData, TValue>) {
  // const { user } = useAuthStore();
  // const navigate = useNavigate();
  const [rowSelection, setRowSelection] = React.useState({});
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  const [sorting, setSorting] = React.useState<SortingState>([]);

  const dateRangeFilterFn = (
    row: Row<PendingReservations>,
    columnId: string,
    filterValue: { gte: string; lte: string }
  ) => {
    const cellValue = row.getValue(columnId) as string;
    return cellValue >= filterValue.gte && cellValue <= filterValue.lte;
  };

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
    // meta: {
    //   fetchPendingReservations,
    // },
    filterFns: {
      dateRange: dateRangeFilterFn,
    },

  });

  // const renderData = (data: any) => {
  //   navigate(`/reservations/${data._id}`, {
  //     state: { data },
  //   });
  //   console.log(data, 'single');
  // };

  return (
    <div className='space-y-4 font-inter'>
      <div className='flex justify-end gap-2'>
        <DataTableToolbar
          table={table}
          searchValue={searchValue}
          setSearchValue={setSearchValue}
          fetchPendingReservations={fetchPendingReservations}
          searchField={searchField}
          setSearchField={setSearchField}
        />
        {/* {user?.role.role === 'Admin' && (
          <Button
            variant={'outline'}
            className="text-secondary font-medium"
            onClick={() => navigate('/reservations/add-new')}
          >
            <Plus className="w-4 mr-2" /> Add New
          </Button>
        )} */}
      </div>
      <div className='rounded-md border p-[2px]'>
        <Table className='text-nowrap'>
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
                  className='cursor-pointer text-black'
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
                  className='h-24 text-center'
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
        totalActivities={totalPendingReservations}
        onPageChange={setPage}
      />
    </div>
  );
}
