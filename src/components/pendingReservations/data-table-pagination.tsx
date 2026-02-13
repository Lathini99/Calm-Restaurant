import { ChevronLeftIcon, ChevronRightIcon } from '@radix-ui/react-icons';
import { Table } from '@tanstack/react-table';
import { Button } from '@/components/ui/button';

interface DataTablePaginationProps<TData> {
  table: Table<TData>;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  setPage: (page: number) => void;
  totalData?: number;
}

export function DataTablePagination<TData>({
  table,
  currentPage,
  onPageChange,
  setPage,
  totalPages,
}: DataTablePaginationProps<TData>) {
  const handlePageChange = (newPage: number) => {
    onPageChange(newPage);
    setPage(newPage);
    table.setPageIndex(newPage - 1);
  };

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className='flex flex-col md:flex-row'>
      <div className='flex items-center w-full space-x-6 lg:space-x-8'>
        <div className='flex items-center justify-between w-full'>
          <Button
            variant='outline'
            className='text-[#667085] font-inter font-medium border-secondary py-4 flex flex-row items-center space-x-2'
            onClick={() => {
              if (currentPage > 1) {
                handlePageChange(currentPage - 1);
              }
            }}
            disabled={currentPage <= 1}
          >
            <ChevronLeftIcon className='h-4 w-4' />
            <span>Previous</span>
          </Button>

          {/* Page Number Buttons */}
          <div className='flex flex-row items-center space-x-2'>
            {pageNumbers.map((pageNumber) => (
              <button
                key={pageNumber}
                className={`rounded-lg py-1 px-3.5 cursor-pointer ${
                  pageNumber === currentPage ? 'bg-[#C3375F]' : 'bg-transparent'
                }`}
                onClick={() => handlePageChange(pageNumber)}
                aria-current={pageNumber === currentPage ? 'page' : undefined}
              >
                <span
                  className={`${
                    pageNumber === currentPage ? 'text-white' : 'text-black'
                  } text-xs`}
                >
                  {pageNumber}
                </span>
              </button>
            ))}
          </div>

          <Button
            variant='outline'
            className='text-[#667085] font-inter font-medium border-secondary py-4 flex flex-row items-center space-x-2'
            onClick={() => {
              if (currentPage < totalPages) {
                handlePageChange(currentPage + 1);
              }
            }}
            disabled={currentPage >= totalPages}
          >
            <span>Next</span>
            <ChevronRightIcon className='h-4 w-4' />
          </Button>
        </div>
      </div>
    </div>
  );
}
