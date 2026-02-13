import { ColumnDef } from "@tanstack/react-table";
import { Eye, FilePenLine, Trash2 } from "lucide-react";
import { deleteMenuCategory } from "@/api/categoryApi";
import { MenuCategory } from "@/types";
import { ConfirmDialog } from "@/components/DeleteBox";
import Category from "@/pages/MenuManagement/Category/Category";
import { useState } from "react";
import { useCurrentUser } from "@/store/hooks/auth";

declare module "@tanstack/react-table" {
  interface TableMeta<TData> {
    fetchMenuCategories?: () => void;
  }
}

export const columns: ColumnDef<MenuCategory>[] = [
  {
    accessorKey: "categoryId",
    header: "Category ID",
    cell: ({ row }) => `#${row.getValue("categoryId")}`,
  },
  {
    accessorKey: "menuCategoryImage",
    header: "Menu Image",
    cell: ({ row }) => {
      const imageUrl = row.getValue<string>("menuCategoryImage");

      return (
        <div className="flex">
          {typeof imageUrl === "string" && imageUrl ? (
            <img
              src={imageUrl}
              alt="Menu"
              className="object-cover w-12 h-12 rounded"
            />
          ) : (
            <span> - </span>
          )}
        </div>
      );
    },
  },

  {
    accessorKey: "categoryName",
    header: "Category Name",
    filterFn: "includesString",
  },
  {
    accessorKey: "description",
    header: "Description",
    filterFn: "includesString",
  },
  {
    id: "actions",
    header: "Action",
    cell: ({ row, table }) => {
      const [isViewModalOpen, setIsViewModalOpen] = useState(false);
      const [isEditModalOpen, setIsEditModalOpen] = useState(false);
      const menuCategory = row.original;
      const { role } = useCurrentUser();
      const isAdmin = role === "Admin";
      console.log(menuCategory);
      // const navigate = useNavigate();

      const handleDelete = async () => {
        try {
          await deleteMenuCategory(menuCategory._id);

          if (table.options.meta?.fetchMenuCategories) {
            table.options.meta.fetchMenuCategories();
          }
        } catch (error: any) {
          console.error("Error during activity deletion:", error);
        }
      };

      return (
        <div className="flex flex-row items-center space-x-1">
          <Eye
            className="cursor-pointer text-buttonColor hover:opacity-75"
            onClick={(e) => {
              e.stopPropagation();
              setIsViewModalOpen(true);
              // navigate(`/category/view/${menuCategory._id}`);
            }}
          />
          {isViewModalOpen && (
            <Category
              id={menuCategory._id}
              action="view"
              onClose={() => setIsViewModalOpen(false)}
              fetchCategories={table.options.meta?.fetchMenuCategories}
            />
          )}
          {isAdmin && (
            <>
              <FilePenLine
                className="w-5 cursor-pointer text-buttonColor hover:opacity-75"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsEditModalOpen(true);
                  // navigate(`/category/edit/${menuCategory._id}`);
                }}
              />

              <ConfirmDialog
                triggerButtonContent={
                  <Trash2 className="w-5 text-buttonColor hover:opacity-75" />
                }
                dialogTitle="Are you sure you want to delete this category?"
                onConfirm={handleDelete}
                triggerButtonProps={{
                  variant: "ghost",
                  className: "p-0 hover:bg-transparent",
                  onClick: (e) => e.stopPropagation(),
                }}
              />
              {isEditModalOpen && (
                <Category
                  id={menuCategory._id}
                  action="edit"
                  onClose={() => setIsEditModalOpen(false)}
                  fetchCategories={table.options.meta?.fetchMenuCategories}
                />
              )}
            </>
          )}
        </div>
      );
    },
  },
];
