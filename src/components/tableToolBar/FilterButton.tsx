// import { DropdownMenuTrigger } from '@radix-ui/react-dropdown-menu';
// import { Filter } from 'lucide-react';
// import { Table } from '@tanstack/react-table';
// import { Button } from '@/components/ui/button';
// import {
//     DropdownMenu,
//     DropdownMenuCheckboxItem,
//     DropdownMenuContent,
//     DropdownMenuLabel,
//     DropdownMenuSeparator,
// } from '@/components/ui/dropdown-menu';

// interface FilterButtonProps<TData> {
//     table: Table<TData>;
// }

// export function FilterButton<TData>({
//     table,
// }: FilterButtonProps<TData>) {
//     return (
//         <DropdownMenu>
//             <DropdownMenuTrigger asChild>

//                 <Button
//                     variant="outline"
//                     className="items-center py-4 ml-auto space-x-2 font-medium lg:flex text-customSlate font-inter"
//                 >
//                     <Filter className="w-4 h-4" />
//                     <span className='text-xs font-inter xl:text-sm'>Filter</span>
//                 </Button>
//             </DropdownMenuTrigger>
//             <DropdownMenuContent align="end" className="min-w-[150px]">
//                 <DropdownMenuLabel>Toggle columns</DropdownMenuLabel>
//                 <DropdownMenuSeparator />
//                 {table
//                     .getAllColumns()
//                     .filter(
//                         (column) =>
//                             typeof column.accessorFn !== 'undefined' && column.getCanHide()
//                     )
//                     .map((column) => {
//                         return (
//                             <DropdownMenuCheckboxItem
//                                 key={column.id}
//                                 className="capitalize"
//                                 checked={column.getIsVisible()}
//                                 onCheckedChange={(value) => column.toggleVisibility(!!value)}
//                             >
//                                 {column.id}
//                             </DropdownMenuCheckboxItem>
//                         );
//                     })}
//             </DropdownMenuContent>
//         </DropdownMenu>
//     );
// }

import { DropdownMenuTrigger } from '@radix-ui/react-dropdown-menu';
import { Filter } from 'lucide-react';
import { Table, Column } from '@tanstack/react-table'; 
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';

interface FilterButtonProps<TData> {
  table: Table<TData>;
}

export function FilterButton<TData>({ table }: FilterButtonProps<TData>) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="items-center py-4 ml-auto space-x-2 font-medium lg:flex text-customSlate font-inter"
        >
          <Filter className="w-4 h-4" />
          <span className="text-xs font-inter xl:text-sm">Filter</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[150px]">
        <DropdownMenuLabel>Toggle columns</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {table
          .getAllColumns()
          .filter(
            (column) =>
              typeof column.accessorFn !== 'undefined' && column.getCanHide()
          )
          .map((column) => {
            const header = column.columnDef.header;

            // Check if header is a function and provide context correctly
            const displayName =
              typeof header === 'function'
                ? (header as (props: { column: Column<TData>; table: Table<TData> }) => React.ReactNode)({
                    column,
                    table,
                  })
                : header || ''; 

            return (
              <DropdownMenuCheckboxItem
                key={column.id}
                className="capitalize"
                checked={column.getIsVisible()}
                onCheckedChange={(value) => column.toggleVisibility(!!value)}
              >
                {displayName}
              </DropdownMenuCheckboxItem>
            );
          })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
