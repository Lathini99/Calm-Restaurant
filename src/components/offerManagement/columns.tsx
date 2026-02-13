import { ColumnDef } from '@tanstack/react-table';
import {MenuCategory } from '@/types';

declare module '@tanstack/react-table' {
  interface TableMeta<TData> {
    fetchRoomCategories?: () => void;
    fetchCoupon?: () => void;
  }
}

// Function to dynamically generate columns
export const generateColumns  = (couponNames: string[]): ColumnDef<MenuCategory>[] => {
  const baseColumns: ColumnDef<MenuCategory>[] = [
    {
      accessorKey: 'categoryName',
      header: 'Menu Category',
      filterFn: 'includesString',
    },

  ];

  // Dynamically create coupon columns based on coupon names
  const couponColumns: ColumnDef<MenuCategory>[] = couponNames.map((name) => ({
    accessorKey: name,
    header: `${name}(%)`,
    cell: (info) => {
      return info.getValue() || '-';
    },
  }));
  return [...baseColumns, ...couponColumns];
};
