import DataTable from './grid';
import { ColumnDef } from '@tanstack/react-table';

export type AccommodationItem = {
  id: string;
  description: string;
  date: string;
  quantity: number;
  unitPrice: number;
  total: number;
  coupon?: number;
  discount?: number;
};

type AccommodationGridProps = {
  roomDetails: AccommodationItem[];
};

export const columns: ColumnDef<AccommodationItem>[] = [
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
    accessorKey: 'quantity',
    header: 'Quantity',
    cell: ({ row }) => {
      const value: number | undefined = row.getValue('quantity');
      return <div>{value !== undefined && value !== null ? value : '-'}</div>;
    },
  },
  {
    accessorKey: 'unitPrice',
    header: 'Unit Price',
    cell: ({ row }) => {
      const unitPrice: number | undefined = row.getValue('unitPrice');
      if (unitPrice !== undefined && !isNaN(unitPrice)) {
        const formatted = new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
        }).format(unitPrice);
        return <div className="text-left">{formatted}</div>;
      } else {
        return <div className="text-left">-</div>;
      }
    },
  },
  {
    accessorKey: 'coupon',
    header: 'Coupon Discount',
    cell: ({ row }) => {
      const coupon: number | undefined = row.getValue('coupon');
      return (
        <div>{coupon !== undefined && coupon !== null ? coupon : '-'}</div>
      );
    },
  },
  {
    accessorKey: 'discount',
    header: 'Discount',
    cell: ({ row }) => {
      const discount: number | undefined = row.getValue('discount');
      return (
        <div>
          {discount !== undefined && discount !== null ? `${discount} %` : '-'}
        </div>
      );
    },
  },
  {
    accessorKey: 'total',
    header: 'Total',
    cell: ({ row }) => {
      const total: number | undefined = row.getValue('total');
      const coupon: number | undefined = row.getValue('coupon');
      const discount: number | undefined = row.getValue('discount');

      let finalTotal = total ?? 0;

      if (coupon !== undefined && !isNaN(coupon)) {
        finalTotal -= coupon;
      }

      if (discount !== undefined && !isNaN(discount)) {
        finalTotal -= discount;
      }

      if (!isNaN(finalTotal)) {
        const formatted = new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
        }).format(finalTotal);
        return <div className="font-medium text-left">{formatted}</div>;
      } else {
        return <div className="font-medium text-left">-</div>;
      }
    },
  },
];

export default function AccommodationGrid({
  roomDetails,
}: AccommodationGridProps) {
  return <DataTable data={roomDetails} columns={columns} />;
}