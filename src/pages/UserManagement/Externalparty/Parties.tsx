import Breadcrumbs from '@/components/breadcrumbs';
import { Party,Role } from '@/types';
import { useEffect, useState } from 'react';
// import { Toaster } from 'sonner';
import { columns } from '../../../components/userManagement/party/column';
import { DataTable } from '../../../components/userManagement/party/data-table';
import { getParties } from '@/api/partyApi';
import { getRoles } from '@/api/partyApi';

const Parties = () => {
  const [data, setData] = useState<Party[] | null>(null);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [searchValue, setSearchValue] = useState<string>('');
  const [searchField, setSearchField] = useState<string>('firstName');
  const [selectedBranch, setSelectedBranch] = useState<string | undefined>(undefined);
  const [roles, setRoles] = useState<Role[]>(); 

  const fetchData = async (branchId?: string) => {
    try {
      const result = await getParties(currentPage, searchValue, searchField,branchId);
      console.log('Current Page:', currentPage);
    console.log('Search Value:', searchValue);
    console.log('Search Field:', searchField);
      console.log(result, 'Fetched data');
      setData(result.parties);
      setTotalPages(result.totalPages);
    } catch (error) {
      console.error('Error fetching customers:', error);
    }
  };

  async function fetchRoles() {
    try {
      const result = await getRoles();
      console.log(result);
      //alert(JSON.stringify(result));
      setRoles(result);
    } catch (error) {
      console.error('Error fetching roles:', error);
    }
  }
  

  useEffect(() => {
    fetchData(selectedBranch);
    fetchRoles();
  }, [currentPage, searchValue, searchField, selectedBranch]);

  return (
    <div className="flex flex-col space-y-4 md:px-3 ">
      <div className="flex items-center justify-between">
        <Breadcrumbs
          items={[
            {
              label: 'User Management',
              href: '/user',
              isCurrent: true,
            },
            {
              label: 'External Party',
              href: '/external-party',
              isCurrent: true,
            },
          ]}
        />
      </div>
      <DataTable<Party, any>
        columns={columns}
        data={data || []}
        rolesData={roles || []}
        totalPages={totalPages}
        currentPage={currentPage}
        setPage={setCurrentPage}
        fetchParties={fetchData}
        totalParties={data?.length || 0}
        searchValue={searchValue}
        searchField={searchField}
        setSearchField={setSearchField}
        setSearchValue={setSearchValue}
        selectedBranch={selectedBranch} 
        setSelectedBranch={setSelectedBranch} 
      />
    </div>
  );
};

export default Parties;
