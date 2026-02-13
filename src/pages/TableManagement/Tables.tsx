import { getTables } from '@/api/tableApi';
import Breadcrumbs from '@/components/breadcrumbs';
import { Table } from '@/types';
import { useEffect, useState } from 'react';
import { columns } from '../../components/tableManagement/column';
import { DataTable } from '../../components/tableManagement/data-table';

const Tables = () => {
  const [data, setData] = useState<Table[] | null>(null);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [searchValue, setSearchValue] = useState<string>('');
  const [searchField, setSearchField] = useState<string>('firstName');
  const [selectedBranch, setSelectedBranch] = useState<string | undefined>(
    undefined
  );

  const fetchData = async (branchId?: string) => {
    try {
      const result = await getTables(
        currentPage,
        searchValue,
        searchField,
        branchId
      );
      console.log(result, 'Fetched data');
      setData(result.tables);
      setTotalPages(result.totalPages);
    } catch (error) {
      console.error('Error fetching tables:', error);
    }
  };

  useEffect(() => {
    fetchData(selectedBranch);
  }, [currentPage, searchValue, selectedBranch, searchField]);

  return (
    <div className="flex flex-col space-y-4 xl:px-10 md:px-5 ">
      <div className="flex items-center justify-between">
        <Breadcrumbs
          items={[
            {
              label: 'Table Management',
              href: '/table-management',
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
        fetchTables={fetchData}
        totalTables={data?.length || 0}
        searchValue={searchValue}
        searchField={searchField}
        setSelectedBranch={setSelectedBranch}
        setSearchField={setSearchField}
        setSearchValue={setSearchValue}
      />
    </div>
  );
};

export default Tables;
