import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DialogContainer from "@/components/userManagement/user/dialogContainer";
import Breadcrumbs from "@/components/breadcrumbs";
import InputField from "@/components/customComponents/InputFiled2";
import CustomButton from "@/components/buttons/CustomButton";
import { addTable, updateTable, getTableById } from "@/api/tableApi";
import { Table } from "@/types";
import {
  AddTableFormValues,
  AddTableSchema,
} from "@/validations/table.validation";
import CustomPuffLoader from "@/components/CustomPuffLoader";
import MultiSelectDropdown from "@/components/customComponents/MultiSelectDropdown";
import axios from "axios";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

interface TablePageProps {
  id?: string;
  onClose?: () => void;
  action?: "view" | "edit";
  fetchTables?: () => void;
}

const TablePage = ({ id, onClose, action, fetchTables }: TablePageProps) => {
  const navigate = useNavigate();

  const initialTableState = {
    firstName: "",
    lastName: "",
    contactNo: "",
    email: "",
    country: "",
    title: "",
    tableName: "",
    tableHeadCount: "",
    branch: [] as { _id: string; name: string }[],
    branchId: [] as { _id: string; branchName: string }[],
    tableNo: "",
    description: "",
    maxCount: "",
    tableId: "",
    tables: "",
    tableStatus: "",
    extraTable: false,
    tableCountDetails: "",
    availabletables: "",
    tableBoardType: "",
    floorNo: "",
    price: "",
    facilities: [] as string[],
    guests: [],
    vat: "",
    images: [] as string[],
  };

  const [table, setTable] =
    useState<Omit<Table, "_id" | "createdAt" | "updatedAt" | "__v">>(
      initialTableState
    );
  const [branches, setBranches] = useState<any[]>([]);
  const [error, setError] = useState<{ [key: string]: string }>({});
  const isViewMode = action === "view";
  const isEditMode = action === "edit";

  function handleClose() {
    navigate("/table-management");
  }

  useEffect(() => {
    const storedBranches = sessionStorage.getItem("branches");
    if (storedBranches) {
      const parsedBranches = JSON.parse(storedBranches);
      setBranches(parsedBranches);
      console.log("Branches from sessionStorage:", parsedBranches);
    }
  }, []);

  useEffect(() => {
    if (id && (isEditMode || isViewMode)) {
      const fetchTable = async () => {
        try {
          const tableData = await getTableById(id);
          console.log(tableData, "select table");

          if (tableData) {
            const storedBranches = sessionStorage.getItem("branches");
            const parsedBranches = storedBranches
              ? JSON.parse(storedBranches)
              : [];

            // Map branchId from tableData to the branch details stored in sessionStorage
            const updatedBranches = Array.isArray(tableData.branchId)
              ? tableData.branchId.map((branchId: any) => {
                  const branch = parsedBranches.find(
                    (b: { _id: string; name: string }) => b._id === branchId
                  ); // Match by _id
                  return branch
                    ? { _id: branch._id, name: branch.name }
                    : { _id: branchId, name: "Unknown Branch" }; // Fallback for unknown branch
                })
              : [];
            console.log("Updated branches for table:", updatedBranches);

            // Set table state with the updated branches
            setTable({
              ...tableData,
              branch: updatedBranches,
            });
          }
        } catch (error) {
          console.error("Error fetching table:", error);
        }
      };
      fetchTable();
    }
  }, [id, isEditMode, isViewMode]);

  const handleBranchChange = (
    selectedBranches: { _id: string; name: string }[]
  ) => {
    const validBranches = selectedBranches.filter(
      (branch) => branch._id && branch.name
    );
    setTable((prevTable) => ({
      ...prevTable,
      branch: validBranches,
    }));
  };

  const {
    formState: {},
  } = useForm<AddTableFormValues>({
    resolver: zodResolver(AddTableSchema),
    defaultValues: {
      tableNo: "",
      tableName: "",
      tableHeadCount: "",
      tableStatus: "",
    },
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (isViewMode) return;
    setTable({
      ...table,
      [e.target.id]: e.target.value,
    });
    setError((prev) => ({ ...prev, [e.target.id]: "" }));
  };

  const validateTable = (payload: unknown) => {
    console.log("Validating Table Payload:", payload);
    const result = AddTableSchema.safeParse(payload);
    if (!result.success) {
      const newErrors = result.error.errors.reduce((acc, curr) => {
        acc[curr.path[0]] = curr.message;
        console.log("Validation Error:", acc);
        return acc;
      }, {} as { [key: string]: string });
      setError(newErrors);
      console.log("Errors found:", newErrors);
      return false;
    }

    setError({});
    console.log("Validation succeeded.");
    return true;
  };

  const handleSaveClick = async () => {
    try {
      // Transform branch data (assuming table.branch is an array similar to menuItem.branch)
      let transformedBranchId: string[] = [];

      if (Array.isArray(table.branch)) {
        transformedBranchId = table.branch.map((branch) => branch._id); // Extract _id from branch array
      }

      const payload = {
        ...table,
        tableNo: String(table.tableNo),
        tableName: table.tableName,
        tableHeadCount: table.tableHeadCount,
        tableStatus: table.tableStatus,
        branchId: transformedBranchId, 
      };

      console.log("Table Payload to send:", payload);

      if (!validateTable(payload)) return;

      let response;
      if (isEditMode && id) {
        console.log("Updating Table:", payload);
        response = await updateTable(id, payload as any);
      } else {
        console.log("Adding new Table:", payload);
        response = await addTable(payload as any);
        setTable(initialTableState);
      }

      console.log("Response:", response);

      if (fetchTables) {
        console.log("Calling fetchTables...");
        fetchTables();
      } else {
        console.error("fetchTables is not defined");
      }

      if (onClose) {
        onClose();
      }
      console.log("Pass");

      navigate("/table-management");
    } catch (error: any) {
      if (axios.isAxiosError(error)) {
        if (error.response) {
          console.error("Error Response:", error.response);
          console.error("Error Data:", error.response.data);
        } else {
          console.error("Axios Error without response:", error.message);
        }
      } else {
        console.error("An unexpected error occurred:", error);
      }
    }
  };

  return (
    <div>
      <DialogContainer
        open={true}
        onOpenChange={onClose}
        onClose={handleClose}
        title={
          <Breadcrumbs
            textColor="popupTitle"
            items={[
              { label: "Table Management", href: "/table-management" },
              {
                label: isEditMode ? "Edit" : isViewMode ? "View" : "Add",
                href: "",
                isCurrent: true,
              },
            ]}
          />
        }
        footerButtons={
          !isViewMode && (
            <>
              <CustomButton
                name="cancel"
                color="[#111827]"
                onClick={handleClose}
              />
              <CustomButton
                name={isEditMode ? "Update" : "Save"}
                color="[#C3375F]"
                onClick={handleSaveClick}
              />
            </>
          )
        }
        headerClassName="bg-black p-4 text-white"
      >
        <CustomPuffLoader />
        <div className="flex flex-col gap-6">
          <div className="flex flex-col space-y-2">
            <div className="grid grid-cols-1 gap-5">
              {isViewMode ? (
                <InputField
                  id="branch"
                  label="Branch Name"
                  value={
                    table.branch && table.branch.length > 0
                      ? table.branch.map((branch) => branch.name).join(", ")
                      : "No branch selected"
                  }
                  onChange={() => {}} // No change handling in view mode
                  disabled={true} // Disable input for view mode
                  placeholder="Branch"
                  error={error.branch}
                />
              ) : (
                <MultiSelectDropdown
                  label="Branch"
                  options={branches.map((branch) => ({
                    _id: branch._id,
                    name: branch.name,
                  }))}
                  selectedValues={table.branch}
                  onValueChange={handleBranchChange}
                  placeholder="Select Branches"
                />
              )}
              <InputField
                id="tableName"
                label="Table Name"
                value={table.tableName}
                onChange={handleInputChange}
                error={error.tableName}
                placeholder="Enter Table Name"
                disabled={isViewMode}
              />
            </div>
          </div>
          <InputField
            id="tableNo"
            label="Table No"
            value={table.tableNo}
            onChange={handleInputChange}
            error={error.tableNo}
            placeholder="Enter Table No"
            disabled={isViewMode}
          />
          <InputField
            id="tableHeadCount"
            label="Table Head Count"
            value={table.tableHeadCount}
            onChange={handleInputChange}
            error={error.tableHeadCount}
            placeholder="Enter Table Head Count"
            disabled={isViewMode}
          />
          <InputField
            id="tableStatus"
            label="Table Status"
            value={table.tableStatus}
            onChange={handleInputChange}
            error={error.status}
            placeholder="Select Table Status"
            disabled={isViewMode}
          />
        </div>
      </DialogContainer>
    </div>
  );
};

export default TablePage;
