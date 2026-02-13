import DataTable from './grid';
import { ColumnDef } from '@tanstack/react-table';

export type ExtraItem = {
  id: string;
  description: string;
  date: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
  discount?: number;
};

export const columns: ColumnDef<ExtraItem>[] = [
  {
    accessorKey: 'description',
    header: 'Item Description',
    cell: ({ row }) => {
      const value: string | undefined = row.getValue('description');
      return <div>{value || '-'}</div>;
    },
  },
  {
    accessorKey: 'date',
    header: 'Date',
    cell: ({ row }) => {
      const value: string | undefined = row.getValue('date');
      return <div>{value || '-'}</div>;
    },
  },
  {
    accessorKey: 'discount',
    header: 'Discount',
    cell: ({ row }) => {
      const value: number | undefined = row.getValue('discount');
      return <div>{value !== undefined && value !== null ? value : '-'}</div>;
    },
  },
  {
    accessorKey: 'unitPrice',
    header: 'Total',
    cell: ({ row }) => {
      const unitPrice: number | undefined = row.getValue('unitPrice');
      const discount: number | undefined = row.getValue('discount');
      let total = unitPrice;

      if (unitPrice !== undefined && !isNaN(unitPrice)) {
        // Deduct discount if available
        if (discount !== undefined && !isNaN(discount)) {
          total = unitPrice - discount;
        }
        // Format the total with discount applied
        const formatted = new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
        }).format(total!); // Using non-null assertion since total is always defined
        return <div className="text-left">{formatted}</div>;
      } else {
        return <div className="text-left">-</div>;
      }
    },
  },
];

type ExtraTableProps = {
  data: ExtraItem[];
};

export default function ExtraTable({ data }: ExtraTableProps) {
  return <DataTable data={data} columns={columns} />;
}