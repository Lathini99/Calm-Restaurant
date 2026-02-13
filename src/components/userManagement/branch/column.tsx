import { ConfirmDialog } from "@/components/DeleteBox";
//import api from '@/lib/axiosAuth';
import { useCurrentUser } from "@/store/hooks/auth";
import { UserBranch } from "@/types";
import { ColumnDef } from "@tanstack/react-table";
import { Download, Eye, FilePenLine, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { deleteBranch } from "@/api/branchApi";

declare module "@tanstack/react-table" {
  interface TableMeta<TData> {
    fetchBranches?: () => void;
  }
}

const nullValueRenderer = () => {
  return ({ getValue }: { getValue: () => any }) => {
    const value = getValue();
    return value === null || value === undefined || value === "" ? "_" : value;
  };
};

export const columns: ColumnDef<UserBranch>[] = [
  {
    accessorKey: "branchName",
    header: "Name",
    filterFn: "includesString",
    cell: nullValueRenderer(),
  },
  {
    accessorKey: "_id",
    header: "Branch Code",
    filterFn: "includesString",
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
          await deleteBranch(customer._id);
          // Update session storage to remove the deleted branch
          const existingBranches: { _id: string; name: string }[] = JSON.parse(
            sessionStorage.getItem("branches") || "[]"
          );

          // Use the correct type for the branch parameter in the filter function
          const updatedBranches = existingBranches.filter(
            (branch: { _id: string }) => branch._id !== customer._id
          );

          sessionStorage.setItem("branches", JSON.stringify(updatedBranches));
          if (table.options.meta?.fetchBranches) {
            table.options.meta.fetchBranches();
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
                navigate(`/branch/view/${customer._id}`);
              }}
            />
            {isAdmin && (
              <>
                <FilePenLine
                  className="w-5 cursor-pointer text-buttonColor hover:opacity-75"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/branch/edit/${customer._id}`);
                  }}
                />

                <ConfirmDialog
                  triggerButtonContent={
                    <Trash2 className="w-5 text-buttonColor hover:opacity-75" />
                  }
                  dialogTitle="Are you sure you want to delete the branch ?"
                  onConfirm={handleDelete}
                  triggerButtonProps={{
                    variant: "ghost",
                    className: "p-0 hover:bg-transparent",
                    onClick: (e) => e.stopPropagation(),
                  }}
                />
                <Download className="w-5 text-buttonColor hover:opacity-75" />
              </>
            )}
          </div>
        </>
      );
    },
  },
];
