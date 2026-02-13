// import { deleteUser } from '@/api/userApi';
import { ConfirmDialog } from '@/components/DeleteBox';
// import { Button } from '@/components/ui/button';
import { SystemUser } from '@/types';
import { ColumnDef } from '@tanstack/react-table';
import { Download, Eye, FilePenLine, Trash2 } from 'lucide-react';
import { useCurrentUser } from '@/store/hooks/auth';
import { useNavigate } from 'react-router-dom';
import { deleteUser } from '@/api/userApi';

declare module '@tanstack/react-table' {
  interface TableMeta<TData> {
    fetchUsers?: () => void;
  }
}

export const columns: ColumnDef<SystemUser>[] = [
  {
    accessorKey: 'firstName',
    header: 'Name',

  },
  {
    accessorKey: 'email',
    header: 'Email',
    filterFn: 'includesString',
  },
  {
    accessorKey: 'contactNo',
    header: 'Contact Number',
    filterFn: 'includesString',
  },
  {
    // accessorKey: 'role.roleName',
    accessorKey: 'role.roleName',
    header: 'Role',
    // cell: ({ row }) => `${row.getValue('role')}`,
    filterFn: 'includesString',
  },
  {
    accessorKey: 'nic',
    header: 'NIC',
    filterFn: 'includesString',
  },
  {
    // accessorKey: 'action',
    id: 'actions',
    header: 'Action',
    cell: ({ row, table }) => {
      // const [isViewModalOpen, setIsViewModalOpen] = useState(false);
      // const [isEditModalOpen, setIsEditModalOpen] = useState(false);
      const systemUser = row.original;
      const { role } = useCurrentUser();
      const isAdmin = role === 'Admin';
      console.log(role);
      console.log(isAdmin);
      const navigate = useNavigate();
      // const { user } = useAuthStore();

      // const isAdmin = user?.role.role === 'Admin'

      const handleDelete = async () => {
        try {
          await deleteUser(systemUser._id);
         
          if (table.options.meta?.fetchUsers) {
            table.options.meta.fetchUsers();
          }
        } catch (error: any) {
          if (
            error.response &&
            error.response.data &&
            error.response.data.message
          ) {
  
          } else {
  
          }
        }
      };

      return (
        <div className='flex flex-row items-center space-x-1'>
          <Eye
            className='cursor-pointer text-buttonColor hover:opacity-75 '
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/user/view/${systemUser._id}`); 
            }}
          />
          {isAdmin && (
            <>
          <FilePenLine
            className="w-5 cursor-pointer text-buttonColor hover:opacity-75"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/user/edit/${systemUser._id}`); // Navigate to edit page with menuId
            }}
          />
          {/* Delete icon with confirmation dialog */}
          <ConfirmDialog
            triggerButtonContent={
              <Trash2 className="w-5 text-buttonColor hover:opacity-75" />
            }
            dialogTitle="Are you sure you want to delete this User?"
            onConfirm={handleDelete} // Confirm deletion
            triggerButtonProps={{
              variant: "ghost",
              className: "p-0 hover:bg-transparent",
              onClick: (e) => e.stopPropagation(), // Prevent triggering row click
            }}
          />
          <Download
            className="w-5 cursor-pointer text-buttonColor hover:opacity-75"
          />


          {/* This is the real code and only admin can see other icons */}
          {/* {isAdmin && (
            <>
              <FilePenLine
                className='w-5 text-buttonColor hover:opacity-75'
                onClick={(e) => {
                  e.stopPropagation();
                  setIsEditModalOpen(true);
                }}
              />

              <ConfirmDialog
                triggerButtonContent={
                  <Trash2 className='w-5 text-buttonColor hover:opacity-75 ' />
                }
                dialogTitle='Are you sure you want to delete this user?'
                onConfirm={handleDelete}
                triggerButtonProps={{
                  variant: 'ghost',
                  className: 'p-0 hover:bg-transparent',
                  onClick: (e) => e.stopPropagation(),
                }}
              />
              <Button
                variant='ghost'
                className='p-0'
              // onClick={(e) => {
              //   e.stopPropagation();
              //   setIsEditModalOpen(true);
              // }}
              >
                <Download className='w-5 text-buttonColor hover:opacity-75' />
              </Button>
              {isViewModalOpen && (
                <User
                  id={systemUser._id}
                  action="view"
                  onClose={() => setIsViewModalOpen(false)}
                />
              )}

              {isEditModalOpen && (
                <User
                  id={systemUser._id}
                  action="edit"
                  onClose={() => setIsEditModalOpen(false)}
                />
              )}
            </>
          )} */}
           </>
          )}
        </div>
      );
    },
  },
];
