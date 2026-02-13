import {
  ColumnDef,
  flexRender,
  useReactTable,
  getCoreRowModel,
} from '@tanstack/react-table';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { ScrollArea } from '../ui/scroll-area';

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  fetchMenuCategories: () => Promise<void>;
}

export function DataTable<TData, TValue>({
  columns,
  data,
  fetchMenuCategories,
}: DataTableProps<TData, TValue>) {
 
  const table = useReactTable<TData>({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    meta: {
      fetchMenuCategories,
    },
  });

  return (
    <div className="space-y-4">
      <div className="rounded-md border p-[2px]">
        <Table className=" font-inter">
          <div>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead key={header.id} style={{ maxWidth: '200px', width: '200px' }}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
          </div>
          <ScrollArea className="h-[300px] ">
            <div className='w-full'>
              <TableBody className=''>
                {table.getRowModel().rows?.length ? (
                  table.getRowModel().rows.map((row) => (
                    <TableRow
                      key={row.id}
                      className="text-black"
                    >
                      {row.getVisibleCells().map((cell) => (
                        <TableCell key={cell.id} style={{ maxWidth: '200px', width: '200px' }}>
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
            </div>
          </ScrollArea>
        </Table>
      </div>
    </div>
  );
}
