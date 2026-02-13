import { useState, useEffect } from 'react';
import { columns } from '@/components/userManagement/user/Columns';
import { DataTable } from '@/components/userManagement/user/data-table';
import { Role, SystemUser } from '@/types';
import Breadcrumbs from '@/components/breadcrumbs';
import { getRoles, getUsers } from '@/api/userApi';

const UserManagement = () => {
  const [users, setUsers] = useState<SystemUser[] | null>(null);
  const [roles, setRoles] = useState<Role[]>();
  const [totalPages, setTotalPages] = useState<number>(1);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [searchValue, setSearchValue] = useState<string>('');
  const [searchField, setSearchField] = useState<string>('firstName');
  const [selectedBranch, setSelectedBranch] = useState<string | undefined>(
    undefined
  );

  const fetchData = async (branchId?: string) => {
    try {
      const result = await getUsers(
        currentPage,
        searchValue,
        searchField,
        branchId
      );
      console.log(result, 'Fetched data');
      setUsers(result.users);
      setTotalPages(result.totalPages);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  // const fetchData = async (branchId?: string) => {
  //   try {
  //     const result = await getUsers(
  //       currentPage,
  //       searchValue,
  //       searchField,
  //       branchId
  //     );
  //     const filteredUsers = result.users.filter((user: SystemUser) => !user.isExternalUser);
  //     console.log(filteredUsers, 'Fetched filtered data');
  //     setUsers(filteredUsers);
  //     setTotalPages(result.totalPages);
  //   } catch (error) {
  //     console.error('Error fetching data:', error);
  //   }
  // };
  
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
  }, [currentPage, searchValue, searchField, totalPages, selectedBranch]);

  return (
    <div className="flex flex-col space-y-4 md:px-3">
      <div className="flex items-center justify-between">
        <Breadcrumbs
          items={[
            { label: 'User Management', href: '/user' },
            { label: 'System User', href: '/user', isCurrent: true },
          ]}
        />
      </div>
      <DataTable
        columns={columns}
        data={users || []}
        rolesData={roles || []}
        totalPages={totalPages}
        currentPage={currentPage}
        setPage={setCurrentPage}
        totalUsers={users?.length || 0}
        fetchUsers={fetchData}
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

export default UserManagement;
