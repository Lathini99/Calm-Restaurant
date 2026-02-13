import { ConfirmDialog } from '@/components/DeleteBox';
import { useCurrentUser } from '@/store/hooks/auth';
import { Customer } from '@/types';
import { ColumnDef } from '@tanstack/react-table';
import { Eye, FilePenLine, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { deleteCustomer } from '@/api/customerApi'


declare module '@tanstack/react-table' {
  interface TableMeta<TData> {
    fetchCustomers?: () => void;
  }
}

const nullValueRenderer = () => {
  return ({ getValue }: { getValue: () => any }) => {
    const value = getValue();
    return value === null || value === undefined || value === '' ? '_' : value;
  };
}

export const columns: ColumnDef<Customer>[] = [
  {
    accessorKey: 'customerId',
    header: 'Customer ID',
    cell: ({ row }) => {
      const customerId = row.getValue('customerId');
      return customerId ? `#${customerId}` : '-'; 
    },
    
  },
  {
    accessorKey: 'firstName',
    header: 'Name',
    filterFn: 'includesString',
    cell: nullValueRenderer(),
  },
  {
    accessorKey: 'contactNo',
    header: 'Contact Number',
    cell: nullValueRenderer(),
    filterFn: 'includesString',
  },
  // {
  //   accessorKey: 'nic',
  //   header: 'NIC / Passport',
  //   cell: nullValueRenderer(),
  //   filterFn: 'includesString',
  // },
  {
    accessorKey: 'email',
    header: 'Email',
    filterFn: 'includesString',
    cell: nullValueRenderer(),
  },
  {
    accessorKey: 'country',
    header: 'Country',
    cell: nullValueRenderer(),
  },
  {

    id: 'actions',
    header: 'Action',
    cell: ({ row, table }) => {
      const navigate = useNavigate();
      const customer = row.original;

      const { role } = useCurrentUser();
      const isAdmin = role === 'Admin'


      const handleDelete = async () => {
        try {
          await deleteCustomer(customer._id);
          if (table.options.meta?.fetchCustomers) {
            table.options.meta.fetchCustomers();
          }
        } catch (error: any) {
        }
      };



      // const handleReportDownload = async () => {
      //   try {
      //     await api.get(`/download-customers/${customer._id}`);
      //   } catch (error: any) {
      //     if (
      //       error.response &&
      //       error.response.data &&
      //       error.response.data.message
      //     ) {

      //     } else {

      //     }
      //   }
      // };
      return (
        <>
          <div className='flex flex-row items-center space-x-1'>
            <Eye
              className='cursor-pointer text-buttonColor hover:opacity-75'
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/customer-management/view/${customer._id}`);
              }}
            />
            {isAdmin && (
              <>
                <FilePenLine
                  className='w-5 cursor-pointer text-buttonColor hover:opacity-75'
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/customer-management/edit/${customer._id}`);
                  }}
                />

                <ConfirmDialog
                  triggerButtonContent={
                    <Trash2 className='w-5 text-buttonColor hover:opacity-75' />
                  }
                  dialogTitle='Are you sure you want to delete Customer ?'
                  onConfirm={handleDelete}
                  triggerButtonProps={{
                    variant: 'ghost',
                    className: 'p-0 hover:bg-transparent',
                    onClick: (e) => e.stopPropagation(),
                  }}
                />

                {/* <Download
                  className='w-5 text-buttonColor hover:opacity-75 '
                  onClick={handleReportDownload}
                /> */}
              </>
             )}

          </div>
        </>


      );
    },
  },
];