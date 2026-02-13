// import {
//   ColumnDef,
//   ColumnFiltersState,
//   Row,
//   SortingState,
//   VisibilityState,
//   flexRender,
//   getCoreRowModel,
//   getFacetedRowModel,
//   getFacetedUniqueValues,
//   getFilteredRowModel,
//   getPaginationRowModel,
//   getSortedRowModel,
//   useReactTable,
// } from "@tanstack/react-table";
// import * as React from "react";

// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// // import { useAuthStore } from "@/store/authStore";
// import { Reservation } from "@/types";
// import AddNewButton from "../tableToolBar/AddNewButton";
// import { DataTablePagination } from "./data-table-pagination";
// import { DataTableToolbar } from "./data-table-toolbar";
// import api from "../../lib/axiosAuth";

// interface DataTableProps<TData, TValue> {
//   columns: ColumnDef<TData, TValue>[];
//   data: TData[];
//   totalPages: number;
//   currentPage: number;
//   setPage: (page: number) => void;
//   totalData?: number;
//   fetchData: (page?: number) => Promise<void>;
// }

// export function DataTable<TData, TValue>({
//   columns,
//   data,
//   currentPage,
//   setPage,
//   totalPages,
//   totalData,
// }: DataTableProps<TData, TValue>) {
//   // const { user } = useAuthStore();

//   const [rowSelection, setRowSelection] = React.useState({});
//   const [columnVisibility, setColumnVisibility] =
//     React.useState<VisibilityState>({});
//   const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
//     []
//   );
//   const [sorting, setSorting] = React.useState<SortingState>([]);

//   const [resStatus, setResStatus] = React.useState<{ statusName: string }[]>(
//     []
//   ); // Initialize the resStatus state

//   // Fetch the constants for reservation statuses from /reservations-constants API
//   const fetchReservationConstants = React.useCallback(async () => {
//     try {
//       const response = await api.get("/reservations-constants");
//       const statuses = Object.entries(response.data.data.reservationStatus).map(
//         ([value]) => ({
//           statusName: value as string, // Map the statuses correctly
//         })
//       );
//       setResStatus(statuses);
//     } catch (error) {
//       console.error("Error fetching reservation statuses:", error);
//     }
//   }, []);

//   React.useEffect(() => {
//     fetchReservationConstants(); // Fetch statuses when component mounts
//   }, [fetchReservationConstants]);

//   const dateRangeFilterFn = (
//     row: Row<Reservation>,
//     columnId: string,
//     filterValue: { gte: string; lte: string }
//   ) => {
//     const cellValue = row.getValue(columnId) as string;
//     return cellValue >= filterValue.gte && cellValue <= filterValue.lte;
//   };

//   const table = useReactTable({
//     data,
//     columns,
//     state: {
//       sorting,
//       columnVisibility,
//       rowSelection,
//       columnFilters,
//     },

//     enableRowSelection: true,
//     onRowSelectionChange: setRowSelection,
//     onSortingChange: setSorting,
//     onColumnFiltersChange: setColumnFilters,
//     onColumnVisibilityChange: setColumnVisibility,
//     getCoreRowModel: getCoreRowModel(),
//     getFilteredRowModel: getFilteredRowModel(),
//     getPaginationRowModel: getPaginationRowModel(),
//     getSortedRowModel: getSortedRowModel(),
//     getFacetedRowModel: getFacetedRowModel(),
//     getFacetedUniqueValues: getFacetedUniqueValues(),
//     filterFns: {
//       dateRange: dateRangeFilterFn,
//     },
//   });

//   return (
//     <div className="space-y-4">
//       <div className="flex justify-end gap-2">
//         <DataTableToolbar table={table} resStatus={resStatus} />
//         <div className="flex justify-end">
//           {/* {user?.role.roleName === "Admin" && ( */}
//             <AddNewButton navigateTo="/pending-reservations/add-new" />
//           {/* )} */}
//         </div>
//       </div>
//       <div className="border border-solid rounded-lg">
//         <Table className="text-nowrap">
//           <TableHeader>
//             {table.getHeaderGroups().map((headerGroup) => (
//               <TableRow key={headerGroup.id}>
//                 {headerGroup.headers.map((header) => {
//                   return (
//                     <TableHead key={header.id}>
//                       {header.isPlaceholder
//                         ? null
//                         : flexRender(
//                             header.column.columnDef.header,
//                             header.getContext()
//                           )}
//                     </TableHead>
//                   );
//                 })}
//               </TableRow>
//             ))}
//           </TableHeader>
//           <TableBody>
//             {table.getRowModel().rows?.length ? (
//               table.getRowModel().rows.map((row) => (
//                 <TableRow
//                   key={row.id}
//                   data-state={row.getIsSelected() && "selected"}
//                   className="text-black cursor-pointer font-inter"
//                   // onClick={() => renderData(row.original)}
//                 >
//                   {row.getVisibleCells().map((cell) => (
//                     <TableCell key={cell.id}>
//                       {flexRender(
//                         cell.column.columnDef.cell,
//                         cell.getContext()
//                       )}
//                     </TableCell>
//                   ))}
//                 </TableRow>
//               ))
//             ) : (
//               <TableRow>
//                 <TableCell
//                   colSpan={columns.length}
//                   className="h-24 text-center"
//                 >
//                   No results.
//                 </TableCell>
//               </TableRow>
//             )}
//           </TableBody>
//         </Table>
//       </div>
//       <DataTablePagination
//         table={table}
//         totalPages={totalPages}
//         currentPage={currentPage}
//         setPage={setPage}
//         totalData={totalData}
//         onPageChange={setPage}
//       />
//     </div>
//   );
// }