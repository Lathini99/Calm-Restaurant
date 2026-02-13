import { ConfirmDialog } from '@/components/DeleteBox';
import { useCurrentUser } from '@/store/hooks/auth';
import { Table } from '@/types';
import { ColumnDef } from '@tanstack/react-table';
import { Eye, FilePenLine, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { deleteTable } from '@/api/tableApi'


declare module '@tanstack/react-table' {
  interface TableMeta<TData> {
    fetchTables?: () => void;
  }
}

const nullValueRenderer = () => {
  return ({ getValue }: { getValue: () => any }) => {
    const value = getValue();
    return value === null || value === undefined || value === '' ? '_' : value;
  };
}

export const columns: ColumnDef<Table>[] = [
  {
    accessorKey: 'tableId',
    header: 'Table ID',
    cell: ({ row }) => {
      const tableId = row.getValue('tableId');
      return tableId ? `#${tableId}` : '-'; 
    },
    
  },
  {
    accessorKey: 'tableName',
    header: 'Table Name',
    filterFn: 'includesString',
    cell: nullValueRenderer(),
  },
  {
    accessorKey: 'tableNo',
    header: 'Table No',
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
    accessorKey: 'tableStatus',
    header: 'Table Status',
    filterFn: 'includesString',
    cell: nullValueRenderer(),
  },
  {
    accessorKey: 'tableHeadCount',
    header: 'Table Head Count',
    cell: nullValueRenderer(),
  },
  {

    id: 'actions',
    header: 'Action',
    cell: ({ row, table }) => {
      const navigate = useNavigate();
      const tables = row.original;

      const { role } = useCurrentUser();
      const isAdmin = role === 'Admin'


      const handleDelete = async () => {
        try {
          await deleteTable(tables._id);
          if (table.options.meta?.fetchTables) {
            table.options.meta.fetchTables();
          }
        } catch (error: any) {
        }
      };



      // const handleReportDownload = async () => {
      //   try {
      //     await api.get(`/download-tables/${table._id}`);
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
                navigate(`/table-management/view/${tables._id}`);
              }}
            />
            {isAdmin && (
              <>
                <FilePenLine
                  className='w-5 cursor-pointer text-buttonColor hover:opacity-75'
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/table-management/edit/${tables._id}`);
                  }}
                />

                <ConfirmDialog
                  triggerButtonContent={
                    <Trash2 className='w-5 text-buttonColor hover:opacity-75' />
                  }
                  dialogTitle='Are you sure you want to delete Table ?'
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