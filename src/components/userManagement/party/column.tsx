import { ConfirmDialog } from "@/components/DeleteBox";
//import api from '@/lib/axiosAuth';
import { useCurrentUser } from "@/store/hooks/auth";
import { Party } from "@/types";
import { ColumnDef } from "@tanstack/react-table";
import { Download, Eye, FilePenLine, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { deleteParty } from "@/api/partyApi";

declare module "@tanstack/react-table" {
  interface TableMeta<TData> {
    fetchParties?: () => void;
  }
}

const nullValueRenderer = () => {
  return ({ getValue }: { getValue: () => any }) => {
    const value = getValue();
    return value === null || value === undefined || value === "" ? "_" : value;
  };
};

export const columns: ColumnDef<Party>[] = [
  // {
  //   accessorKey: "customerId",
  //   header: "Customer ID",
  //   cell: ({ row }) => {
  //     const customerId = row.getValue("customerId");
  //     return customerId ? `#${customerId}` : "-";
  //   },
  // },
  {
    accessorKey: "firstName",
    header: "Name",
    filterFn: "includesString",
    cell: nullValueRenderer(),
  },
  {
    accessorKey: "email",
    header: "Email",
    filterFn: "includesString",
    cell: nullValueRenderer(),
  },
  {
    accessorKey: "contactNo",
    header: "Contact Number",
    cell: nullValueRenderer(),
    filterFn: "includesString",
  },
  {
    accessorKey: "role.roleName",
    header: "Role",
    cell: nullValueRenderer(),
  },
  {
    accessorKey: "nic",
    header: "NIC",
    cell: nullValueRenderer(),
  },
  {
    id: "actions",
    header: "Action",
    cell: ({ row, table }) => {
      const navigate = useNavigate();
      const customer = row.original;

      const { role } = useCurrentUser();
      const isAdmin = role === "Admin";

      const handleDelete = async () => {
        try {
          await deleteParty(customer._id);
          if (table.options.meta?.fetchParties) {
            table.options.meta.fetchParties();
          }
        } catch (error: any) {}
      };
      return (
        <>
          <div className="flex flex-row items-center space-x-1">
            <Eye
              className="cursor-pointer text-buttonColor hover:opacity-75"
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/external-party/view/${customer._id}`);
              }}
            />
            {isAdmin && (
            <>
              <FilePenLine
                className="w-5 cursor-pointer text-buttonColor hover:opacity-75"
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/external-party/edit/${customer._id}`);
                }}
              />

              <ConfirmDialog
                triggerButtonContent={
                  <Trash2 className="w-5 text-buttonColor hover:opacity-75" />
                }
                dialogTitle="Are you sure you want to delete this party ?"
                onConfirm={handleDelete}
                triggerButtonProps={{
                  variant: "ghost",
                  className: "p-0 hover:bg-transparent",
                  onClick: (e) => e.stopPropagation(),
                }}
              />
              <Download className="w-5 cursor-pointer text-buttonColor hover:opacity-75" />
            </>
            )}
          </div>
        </>
      );
    },
  },
];
