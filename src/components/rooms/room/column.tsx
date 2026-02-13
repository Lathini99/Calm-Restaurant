import { ColumnDef } from '@tanstack/react-table';
import { Eye, FilePenLine, Trash2 } from 'lucide-react';
import { Room } from '@/types';
import { ConfirmDialog } from '@/components/DeleteBox';
import { useCurrentUser } from '@/store/hooks/auth';
import { deleteRoom } from '@/api/roomApi';
import { useState } from 'react';
// import AddRoom from '@/pages/roomManagement/rooms/Room'

declare module '@tanstack/react-table' {
  interface TableMeta<TData> {
    fetchRooms?: () => void;
  }
}

export const columns: ColumnDef<Room>[] = [
  {
    accessorKey: 'roomNo',
    header: 'Room No',
    cell: ({ row }) => `#${row.getValue('roomNo')}`,
  },
  {
    accessorKey: 'roomCategory.categoryName',
    header: 'Category',
    filterFn: 'includesString',
  },
  {
    accessorKey: 'floorNo',
    header: 'Floor No',
    filterFn: 'includesString',
  },
  {
    accessorKey: 'roomStatus',
    header: 'Room Status',
    filterFn: 'includesString',
    cell: ({ row }) => {
      const status = row.getValue('roomStatus') as keyof typeof statusStyles;

      // Define styles based on room status
      const statusStyles = {
        Available: 'bg-[#E7F8F0] text-[#179D5F] border-none',
        Used: 'bg-[#FEECEB] text-[#F83023] border-none',
        Clean: 'bg-[#E2E9FC] text-[#173D9D] border-none',
        Maintain: 'bg-[#FFFCDF] text-[#C0B122] border-none',
      };

      const statusClassName =
        statusStyles[status] || 'bg-gray-100 text-gray-800 border-none';

      return (
        <div
          className={` py-1 w-20 text-center font-interMedium text-xs rounded-full border ${statusClassName}`}
        >
          {status}
        </div>
      );
    },
  },
  // {
  //   accessorKey: 'roomCategory.vat',
  //   header: 'Vat',
  //   filterFn: 'includesString',
  // },
  // {
  //   accessorKey: 'discount',
  //   header: 'Discount',
  // },
  // {
  //   accessorKey: 'price',
  //   header: 'Price',
  // },
  {
    accessorKey: 'action',
    id: 'actions',
    header: 'Actions',
    cell: ({ row, table }) => {
      const [isViewModalOpen, setIsViewModalOpen] = useState(false);
      const [isEditModalOpen, setIsEditModalOpen] = useState(false);
      const room = row.original;
      const { role } = useCurrentUser();
      const isAdmin = role === 'Admin';

      const handleDelete = async () => {
        try {
          await deleteRoom(room._id);
          if (table.options.meta?.fetchRooms) {
            table.options.meta.fetchRooms();
          }
        } catch (error: any) {
          console.error('Error during activity deletion:', error);
        }
      };

      return (
        <div className="flex flex-row items-center space-x-1">
          <Eye
            className="text-buttonColor hover:opacity-75"
            onClick={(e) => {
              e.stopPropagation();
              setIsViewModalOpen(true);
            }}
          />
          {isAdmin && (
            <>
              <FilePenLine
                className="text-buttonColor hover:opacity-75 w-5"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsEditModalOpen(true);
                }}
              />

              <ConfirmDialog
                triggerButtonContent={
                  <Trash2 className="text-buttonColor w-5 hover:opacity-75" />
                }
                dialogTitle="Are you sure you want to delete Room ?"
                onConfirm={handleDelete}
                triggerButtonProps={{
                  variant: 'ghost',
                  className: 'p-0 hover:bg-transparent',
                  onClick: (e) => e.stopPropagation(),
                }}
              />

              {isViewModalOpen && (
                // <AddRoom
                //   id={room._id}
                //   action="view"
                //   onClose={() => setIsViewModalOpen(false)}
                // />
                <></>
              )}

              {isEditModalOpen && (
                // <AddRoom
                //   id={room._id}
                //   action="edit"
                //   onClose={() => setIsEditModalOpen(false)}
                // />
                <></>
              )}
            </>
          )}
        </div>
      );
    },
  },
];
