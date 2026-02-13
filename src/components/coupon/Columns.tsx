import { ColumnDef } from '@tanstack/react-table';
import { Eye, FilePenLine, Trash2 } from 'lucide-react';
import { Coupons } from '@/types';
import { deleteCoupon, updateCoupon } from "@/api/couponApi";
import { useState } from 'react';
import { ConfirmDialog } from '@/components/DeleteBox';
import { useCurrentUser } from '@/store/hooks/auth';
import CouponPage from '@/pages/coupon/Coupon';
import { Switch } from '@/components/ui/switch';

declare module '@tanstack/react-table' {
  interface TableMeta<TData> {
    fetchCoupons?: () => void;
  }
}

export const columns: ColumnDef<Coupons>[] = [
  {
    accessorKey: 'couponCode',
    header: 'Coupon Code',
    cell: ({ row }) => `${row.getValue('couponCode')}`,
  },
  {
    accessorKey: 'couponName',
    header: 'Coupon Name',
    filterFn: 'includesString',
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row, table }) => {
      const coupon = row.original;
      
      const handleStatusChange = async (checked: boolean) => {
        const newStatus = checked ? 'active' : 'inactive';
        try {
          // Update the coupon status in the API
          await updateCoupon(coupon._id, { status: newStatus });
          
          // After updating, re-fetch the coupons to ensure the table has the latest data
          if (table.options.meta?.fetchCoupons) {
            table.options.meta.fetchCoupons();
          }
        } catch (error) {
          console.error('Error updating status:', error);
        }
      };
  
      // Controlled switch based on the row's current coupon status
      const isChecked = coupon.status === 'active';
  
      return (
        <Switch
          checked={isChecked}
          onCheckedChange={handleStatusChange}
          className="transition-colors focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        />
      );
    },
    filterFn: 'includesString',
  },
  
  {
    accessorKey: 'description',
    header: 'Description',
    filterFn: 'includesString',
  },
  {
    id: 'actions',
    header: 'Action',
    cell: ({ row, table }) => {
      const [isViewModalOpen, setIsViewModalOpen] = useState(false);
      const [isEditModalOpen, setIsEditModalOpen] = useState(false);
      const coupon = row.original;
      const { role } = useCurrentUser();
      const isAdmin = role === 'Admin';


      const handleDelete = async () => {
        try {
          await deleteCoupon(coupon._id);

          if (table.options.meta?.fetchCoupons) {
            table.options.meta.fetchCoupons();
          }
        } catch (error: any) {
          console.error('Error during coupon deletion:', error);

        }
      };

      return (
        <div className="flex flex-row items-center space-x-1">
          <Eye
            className="cursor-pointer text-buttonColor hover:opacity-75"
            onClick={(e) => {
              e.stopPropagation();
              setIsViewModalOpen(true);
            }}
          />
          {isAdmin && (
            <>
              <FilePenLine
                className="w-5 cursor-pointer text-buttonColor hover:opacity-75"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsEditModalOpen(true);
                }}
              />
              <ConfirmDialog
                triggerButtonContent={<Trash2 className="w-5 text-buttonColor hover:opacity-75" />}
                dialogTitle="Are you sure you want to delete this coupon?"
                onConfirm={handleDelete}
                triggerButtonProps={{
                  variant: 'ghost',
                  className: 'hover:bg-transparent p-0',
                  onClick: (e) => e.stopPropagation(),
                }}
              />

              {isViewModalOpen && (
                <CouponPage
                  id={coupon._id}
                  action="view"
                  onClose={() => setIsViewModalOpen(false)}
                />
              )}

              {isEditModalOpen && (
                <CouponPage
                  id={coupon._id}
                  action="edit"
                  onClose={() => setIsEditModalOpen(false)}
                  fetchCoupons={table.options.meta?.fetchCoupons}
                />
              )}
            </>
          )}
        </div>
      );
    },
  },
];