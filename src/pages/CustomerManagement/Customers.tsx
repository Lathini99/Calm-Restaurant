import { getCustomers } from '@/api/customerApi';
import Breadcrumbs from '@/components/breadcrumbs';
import { Customer } from '@/types';
import { useEffect, useState } from 'react';
// import { Toaster } from 'sonner';
import { columns } from '../../components/customerManagement/column';
import { DataTable } from '../../components/customerManagement/data-table';

const Customers = () => {
  const [data, setData] = useState<Customer[] | null>(null);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [searchValue, setSearchValue] = useState<string>('');
  const [searchField, setSearchField] = useState<string>('firstName');
  const [selectedBranch, setSelectedBranch] = useState<string | undefined>(
    undefined
  );

  const fetchData = async (branchId?: string) => {
    try {
      const result = await getCustomers(
        currentPage,
        searchValue,
        searchField,
        branchId
      );
      console.log(result, 'Fetched data');
      setData(result.customers);
      setTotalPages(result.totalPages);
    } catch (error) {
      console.error('Error fetching customers:', error);
    }
  };

  useEffect(() => {
    fetchData(selectedBranch);
  }, [currentPage, searchValue, selectedBranch, searchField]);

  return (
    <div className="flex flex-col space-y-4 md:px-3 ">
      <div className="flex items-center justify-between">
        <Breadcrumbs
          items={[
            {
              label: 'Customer Management',
              href: '/customer-management',
              isCurrent: true,
            },
          ]}
        />
      </div>
      <DataTable
        columns={columns}
        data={data || []}
        totalPages={totalPages}
        currentPage={currentPage}
        setPage={setCurrentPage}
        fetchCustomers={fetchData}
        totalCustomers={data?.length || 0}
        searchValue={searchValue}
        searchField={searchField}
        setSelectedBranch={setSelectedBranch}
        setSearchField={setSearchField}
        setSearchValue={setSearchValue}
      />
    </div>
  );
};

export default Customers;
