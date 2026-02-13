import { ColumnDef } from '@tanstack/react-table';
import { Eye, FilePenLine, Trash2 } from 'lucide-react';
import { Facilities } from '@/types';
import { useState } from 'react';
import { ConfirmDialog } from '@/components/DeleteBox';
// import { useAuthStore } from '@/store/authStore';
import { deleteFacility } from '@/api/facilitieApi';
// import Facility from '@/pages/roomManagement/facilities/Facility';
import { useCurrentUser } from '@/store/hooks/auth';

declare module '@tanstack/react-table' {
  interface TableMeta<TData> {
    fetchFacilities?: () => void;
  }
}

export const columns: ColumnDef<Facilities>[] = [
  {
    accessorKey: 'facilityId',
    header: 'Facility ID',
    cell: ({ row }) => `#${row.getValue('facilityId')}`,
  },
  {
    accessorKey: 'icon',
    header: 'Icon',
    cell: ({ row }) => (
      <img
        src={row.original.icon}
        alt={row.original.facilityName}
        className="w-8 h-8"
      />
    ),
  },
  {
    accessorKey: 'facilityName',
    header: 'Facility Name',
    filterFn: 'includesString',
  },
  {
    accessorKey: 'description',
    header: 'Description',
    filterFn: 'includesString',
  },
  {
    accessorKey: 'action',
    id: 'actions',
    header: 'Actions',
    cell: ({ row, table }) => {
      const [isViewModalOpen, setIsViewModalOpen] = useState(false);
      const [isEditModalOpen, setIsEditModalOpen] = useState(false);
      const facility = row.original;

      const { role } = useCurrentUser();
      const isAdmin = role === 'Admin';

      // const { user } = useAuthStore();
      // const isAdmin = user?.role.role === 'Admin'

      const handleDelete = async () => {
        try {
          await deleteFacility(facility._id);

          if (table.options.meta?.fetchFacilities) {
            table.options.meta.fetchFacilities();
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
                className="text-buttonColor w-5 hover:opacity-75"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsEditModalOpen(true);
                }}
              />

              <ConfirmDialog
                triggerButtonContent={
                  <Trash2 className="text-buttonColor w-5 hover:opacity-75" />
                }
                dialogTitle="Are you sure you want to delete Facility ?"
                onConfirm={handleDelete}
                triggerButtonProps={{
                  variant: 'ghost',
                  className: 'p-0 hover:bg-transparent',
                  onClick: (e) => e.stopPropagation(),
                }}
              />
              {isViewModalOpen && <></>}
              {isEditModalOpen && <></>}
            </>
          )}
        </div>
      );
    },
  },
];
