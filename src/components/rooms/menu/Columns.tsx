import { ConfirmDialog } from "@/components/DeleteBox";
import { MenuItem } from "@/types";
import { ColumnDef } from "@tanstack/react-table";
import { Download, Eye, FilePenLine, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { deleteMenu } from "@/api/menuApi";
import { useCurrentUser } from "@/store/hooks/auth";

declare module "@tanstack/react-table" {
  interface TableMeta<TData> {
    fetchMenus?: () => void;
  }
}

export const columns: ColumnDef<MenuItem>[] = [
  {
    accessorKey: "menuId",
    header: "Menu ID",
    cell: ({ row }) => `#${row.getValue("menuId")}`, // Show menu ID with a hash symbol
  },
  {
    accessorKey: "foodName",
    header: "Food Name",
    filterFn: "includesString",
  },
  {
    accessorKey: "category.categoryName", // Access categoryName from the category object
    header: "Category",
    filterFn: "includesString",
  },
  // {
  //   accessorKey: 'category.menuImage',
  //   header: 'Menu Image',
  //   filterFn: 'includesString',
  // },
  // {
  //   accessorKey: 'mainImage',
  //   header: 'Menu Image',
  //   cell: ({ row }) => {
  //     const imageUrl = row.getValue('mainImage') as string | undefined;
  //     return imageUrl ? (
  //       <img src={imageUrl} alt="Menu" className="w-10 h-10" />
  //     ) : (
  //       <span>No Image</span>
  //     );
  //   },
  // },
  {
    accessorKey: "mainImage",
    header: "Menu Image",
    cell: ({ row }) => {
      const imageUrl = row.getValue<string>("mainImage");

      return (
        <div className="flex">
          {typeof imageUrl === "string" && imageUrl ? (
            <img src={imageUrl} alt="Menu" className="object-cover w-8 h-8 " />
          ) : (
            <span> - </span>
          )}
        </div>
      );
    },
  },

  {
    accessorKey: "menuType",
    header: "Menu Type",
    filterFn: "includesString",
  },
  {
    accessorKey: "price",
    header: "Price",
    cell: ({ row }) => {
      const priceValue = parseFloat(row.getValue("price"));
      return `$${priceValue.toFixed(2)}`;
    },
    filterFn: "includesString",
  },
  {
    accessorKey: "discount",
    header: "Discount",
    cell: ({ row }) => `${row.getValue("discount")}%`,
    filterFn: "includesString",
  },
  {
    id: "actions",
    header: "Action",
    cell: ({ row, table }) => {
      const menuItem = row.original as MenuItem;
      const navigate = useNavigate();

      const { role } = useCurrentUser();
      const isAdmin = role === "Admin";

      const handleDelete = async () => {
        try {
          await deleteMenu(menuItem._id);

          if (table.options.meta?.fetchMenus) {
            table.options.meta.fetchMenus();
          }
        } catch (error: any) {
          console.error("Error during activity deletion:", error);
        }
      };

      return (
        <div className="flex flex-row items-center justify-start space-x-1">
          {/* View icon */}
          <Eye
            className="cursor-pointer text-buttonColor hover:opacity-75"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/menu/view/${menuItem._id}`);
            }}
          />
          {isAdmin && (
            <>
              {/* Edit icon */}
              <FilePenLine
                className="w-5 cursor-pointer text-buttonColor hover:opacity-75"
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/menu/edit/${menuItem._id}`);
                }}
              />

              {/* Delete icon with confirmation dialog */}
              <ConfirmDialog
                triggerButtonContent={
                  <Trash2 className="w-5 text-buttonColor hover:opacity-75" />
                }
                dialogTitle="Are you sure you want to delete this menu item?"
                onConfirm={handleDelete} // Confirm deletion
                triggerButtonProps={{
                  variant: "ghost",
                  className: "p-0 hover:bg-transparent",
                  onClick: (e) => e.stopPropagation(), // Prevent triggering row click
                }}
              />

              <Download className="w-5 text-buttonColor cursor-pointer hover:opacity-75" />
            </>
          )}
        </div>
      );
    },
  },
];
