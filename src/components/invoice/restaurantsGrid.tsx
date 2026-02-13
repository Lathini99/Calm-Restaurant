import DataTable from './grid';
import { ColumnDef } from '@tanstack/react-table';

export type RestaurantItem = {
  id: string;
  description: string;
  date: string;
  quantity: number;
  unitPrice: number;
  total: number;
  coupon?: number;
  discount?: number;
};

type RestaurantsGridProps = {
  restaurantDetails: RestaurantItem[];
};

export const columns: ColumnDef<RestaurantItem>[] = [
  {
    accessorKey: 'description',
    header: 'Item Description',
    cell: ({ row }) => {
      const value = row.getValue<string>('description');
      return <div>{value || '-'}</div>;
    },
  },
  {
    accessorKey: 'date',
    header: 'Date',
    cell: ({ row }) => {
      const value = row.getValue<string>('date');
      return <div>{value || '-'}</div>;
    },
  },
  {
    accessorKey: 'total',
    header: 'Gross Amount',
    cell: ({ row }) => {
      const total = row.getValue<number>('total');
      return (
        <div className="text-left">
          {isNaN(total)
            ? '-'
            : new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
              }).format(total)}
        </div>
      );
    },
  },
  {
    accessorKey: 'discount',
    header: 'Discount',
    cell: ({ row }) => {
      const coupon = row.getValue<number | undefined>('coupon') ?? 0;
      const discount = row.getValue<number | undefined>('discount') ?? 0;
      const totalDiscount = coupon + discount;

      return (
        <div className="text-left">
          {totalDiscount > 0
            ? new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
              }).format(totalDiscount)
            : '-'}
        </div>
      );
    },
  },
  {
    id: 'netAmount',
    header: 'Net Amount',
    cell: ({ row }) => {
      const total = row.getValue<number | undefined>('total') ?? 0;
      const coupon = row.getValue<number | undefined>('coupon') ?? 0;
      const discount = row.getValue<number | undefined>('discount') ?? 0;

      const finalTotal = total - coupon - discount;

      return (
        <div className="font-medium text-left">
          {new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
          }).format(finalTotal)}
        </div>
      );
    },
  },
];

export default function RestaurantsGrid({
  restaurantDetails,
}: RestaurantsGridProps) {
  return <DataTable data={restaurantDetails} columns={columns} />;
}
