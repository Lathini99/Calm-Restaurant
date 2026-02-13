// import { ChevronLeftIcon, ChevronRightIcon } from "@radix-ui/react-icons";
// import { Button } from "@/components/ui/button";
// import { Table } from "@tanstack/react-table";

// interface PaginationProps<TData> {
//   currentPage: number;
//   totalPages: number;
//   onPageChange: (page: number) => void;
//   table: Table<TData>;
//   setPage: (page: number) => void;
//   totalActivities?: number; // Optionally include total activities
// }

// const Pagination = <TData,>({
//   currentPage,
//   totalPages,
//   onPageChange,
//   table,
//   setPage,
// }: // totalActivities,
// PaginationProps<TData>) => {
//   const handlePageChange = (newPage: number) => {
//     onPageChange(newPage);
//     setPage(newPage);
//     table.setPageIndex(newPage - 1);
//   };

//   const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

//   return (
//     <div className="flex flex-col items-center font-medium md:flex-row md:justify-between font-interMedium">
//       <Button
//         variant="outline"
//         className="flex flex-row items-center py-4 space-x-2 font-medium text-PaginationTextcol font-inter border-secondary"
//         onClick={() => {
//           if (Number(currentPage) > 1) {
//             handlePageChange(Number(currentPage) - 1);
//           }
//         }}
//         disabled={Number(currentPage) <= 1}
//       >
//         <ChevronLeftIcon className="w-4 h-4 text-PaginationTextcol" />
//         <span>Previous</span>
//       </Button>

//       <div className="flex flex-row items-center space-x-2">
//         {pageNumbers.map((pageNumber) => {
//           const isCurrentPage = Number(pageNumber) === Number(currentPage);

//           const buttonStyles = {
//             backgroundColor: isCurrentPage ? "#C3375F" : "transparent",
//             color: isCurrentPage ? "white" : "black",
//           };

//           return (
//             <button
//               key={pageNumber}
//               className="rounded-lg py-1 px-3.5 cursor-pointer"
//               style={buttonStyles}
//               onClick={() => {
//                 isCurrentPage ? null : handlePageChange(pageNumber);
//               }}
//               aria-current={isCurrentPage ? "page" : undefined}
//             >
//               <span className="text-sm">{pageNumber}</span>
//             </button>
//           );
//         })}
//       </div>

//       <Button
//         variant="outline"
//         className="text-[#667085] font-inter font-medium border-secondary py-4 flex flex-row items-center space-x-2"
//         onClick={() => {
//           if (Number(currentPage) < totalPages) {
//             handlePageChange(Number(currentPage) + 1);
//           }
//         }}
//         disabled={Number(currentPage) >= totalPages}
//       >
//         <span>Next</span>
//         <ChevronRightIcon className="w-4 h-4" />
//       </Button>
//     </div>
//   );
// };

// export default Pagination;


import { ChevronLeftIcon, ChevronRightIcon } from "@radix-ui/react-icons";
import { Button } from "@/components/ui/button";
import { Table } from "@tanstack/react-table";

interface PaginationProps<TData> {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  table: Table<TData>;
  setPage: (page: number) => void;
  totalActivities?: number; // Optionally include total activities
}

const Pagination = <TData,>({
  currentPage,
  totalPages,
  onPageChange,
  table,
  setPage,
}: PaginationProps<TData>) => {
  const handlePageChange = (newPage: number) => {
    onPageChange(newPage);
    setPage(newPage);
    table.setPageIndex(newPage - 1);
  };

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex flex-col items-center font-medium md:flex-row md:justify-between font-interMedium">
      <Button
        variant="outline"
        className="flex flex-row items-center py-4 space-x-2 font-medium text-PaginationTextcol font-inter border-secondary"
        onClick={() => {
          if (Number(currentPage) > 1) {
            handlePageChange(Number(currentPage) - 1);
          }
        }}
        disabled={Number(currentPage) <= 1}
      >
        <ChevronLeftIcon className="w-4 h-4 text-PaginationTextcol" />
        <span>Previous</span>
      </Button>

      <div className="flex flex-row items-center space-x-2">
        {pageNumbers.map((pageNumber) => {
          const isCurrentPage = Number(pageNumber) === Number(currentPage);

          const buttonStyles = {
            backgroundColor: isCurrentPage ? "#C3375F" : "transparent",
            color: isCurrentPage ? "white" : "black",
            cursor: isCurrentPage ? "default" : "pointer", // Remove cursor pointer for current page
          };

          return (
            <button
              key={pageNumber}
              className="rounded-lg py-1 px-3.5"
              style={buttonStyles}
              onClick={() => {
                if (!isCurrentPage) handlePageChange(pageNumber);
              }}
              aria-current={isCurrentPage ? "page" : undefined}
            >
              <span className="text-sm">{pageNumber}</span>
            </button>
          );
        })}
      </div>

      <Button
        variant="outline"
        className="text-[#667085] font-inter font-medium border-secondary py-4 flex flex-row items-center space-x-2"
        onClick={() => {
          if (Number(currentPage) < totalPages) {
            handlePageChange(Number(currentPage) + 1);
          }
        }}
        disabled={Number(currentPage) >= totalPages}
      >
        <span>Next</span>
        <ChevronRightIcon className="w-4 h-4" />
      </Button>
    </div>
  );
};

export default Pagination;
