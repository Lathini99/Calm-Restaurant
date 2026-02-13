import { useState, useEffect } from 'react';
import { columns } from '../../../components/userManagement/branch/column';
import { DataTable } from '../../../components/userManagement/branch/data-table';
import { UserBranch } from '@/types';
import Breadcrumbs from '@/components/breadcrumbs';
import { getAllBranches } from '@/api/branchApi';
import WarningMessage from '@/components/customComponents/branchNotifications';

const Branches = () => {
  const [data, setData] = useState<UserBranch[] | null>(null);
  const [totalPages, _] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchValue, setSearchValue] = useState<string>('');
  const [searchField, setSearchField] = useState<string>('branchName'); // Default search by branch name

  const fetchBranches = async () => {
    try {
      const response = await getAllBranches(
        //currentPage,
        searchValue,
        searchField
      );
      setData(response.branches);
      console.log('Branch Data:',response.branches);
      //setTotalPages(response.totalPages);
    } catch (error) {
      console.error('Error fetching branches:', error);
    }
  };

  useEffect(() => {
    fetchBranches();
  }, [currentPage, searchValue, searchField]);

  return (
    <div className="flex flex-col space-y-4 md:px-3">
      <div className="flex justify-end py-2">
        <WarningMessage message="This system can only add 3 branches" />
      </div>
      <Breadcrumbs
        items={[
          { label: 'User Management', href: '/user' },
          { label: 'Branch', href: '/branch', isCurrent: true },
        ]}
      />
      <DataTable<UserBranch>
        columns={columns}
        data={data || []}
        Branches={async () => {}}
        totalPages={totalPages}
        currentPage={currentPage}
        setPage={setCurrentPage}
        totalBranches={data?.length || 0}
        fetchBranches={fetchBranches}
        searchValue={searchValue}
        searchField={searchField}
        setSearchField={setSearchField}
        setSearchValue={setSearchValue}
      />
    </div>
  );
};

export default Branches;
