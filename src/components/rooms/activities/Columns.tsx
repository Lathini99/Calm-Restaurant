import { ColumnDef } from '@tanstack/react-table';
import { Eye, FilePenLine, Trash2 } from 'lucide-react';
import { Activities } from '@/types';
import { deleteActivity } from '@/api/activityApi';
import { useState } from 'react';
import { ConfirmDialog } from '@/components/DeleteBox';
import { useCurrentUser } from '@/store/hooks/auth';
// import ActivityPage from '@/pages/roomManagement/activities/Activity';

declare module '@tanstack/react-table' {
  interface TableMeta<TData> {
    fetchActivities?: () => void;
  }
}

export const columns: ColumnDef<Activities>[] = [
  {
    accessorKey: 'activityId',
    header: 'Activity ID',
    cell: ({ row }) => `#${row.getValue('activityId')}`,
  },
  {
    accessorKey: 'icon',
    header: 'Icon',
    cell: ({ row }) => (
      <img
        src={row.original.icon}
        alt={row.original.activityName}
        className="w-8 h-8"
      />
    ),
  },
  {
    accessorKey: 'activityName',
    header: 'Activity Name',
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
      const activity = row.original;
      const { role } = useCurrentUser();
      const isAdmin = role === 'Admin';

      const handleDelete = async () => {
        try {
          await deleteActivity(activity._id);

          if (table.options.meta?.fetchActivities) {
            table.options.meta.fetchActivities();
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
                  <Trash2 className="text-buttonColor hover:opacity-75 w-5" />
                }
                dialogTitle="Are you sure you want to delete this activity?"
                onConfirm={handleDelete}
                triggerButtonProps={{
                  variant: 'ghost',
                  className: 'hover:bg-transparent p-0',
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
