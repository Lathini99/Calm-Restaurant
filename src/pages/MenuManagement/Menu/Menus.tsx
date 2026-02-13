import { useState, useEffect } from 'react';
import { columns } from '@/components/rooms/menu/Columns';
import { DataTable } from '../../../components/rooms/menu/data-table';
import { MenuItem } from '@/types';
import Breadcrumbs from '@/components/breadcrumbs';
import { getMenus } from '@/api/menuApi'; 

const Menus = () => {
  const [data, setData] = useState<MenuItem[] | null>(null);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [searchValue, setSearchValue] = useState<string>('');
  const [searchField, setSearchField] = useState<string>('foodName');
  const [selectedBranch, setSelectedBranch] = useState<string | undefined>(undefined); 
  const [selectedMenuType, setSelectedMenuType] = useState<string>(''); 

  // Fetch menus and handle branch filtering
  const fetchMenus = async (branchId?: string) => {
    try {
      const response = await getMenus(currentPage, searchValue, searchField, branchId); 
      setData(response.menus);
      console.log(response.menus);
      setTotalPages(response.totalPages);
    } catch (error) {
      console.error('Error fetching menus:', error);
    }
  };

  useEffect(() => {
    fetchMenus(selectedBranch); 
  }, [currentPage, searchValue, searchField, selectedBranch, selectedMenuType]); 

  return (
    <div className="flex flex-col space-y-4 md:px-3">
      <Breadcrumbs
        items={[
          { label: 'Menu Management', href: '/menu' },
          { label: 'Menu', href: '/menu', isCurrent: true },
        ]}
      />
      <DataTable
        columns={columns}
        data={data || []} 
        totalPages={totalPages}
        currentPage={currentPage}
        setPage={setCurrentPage}
        totalItems={data?.length || 0}  
        fetchMenus={fetchMenus}
        searchValue={searchValue}
        searchField={searchField}
        setSearchField={setSearchField}
        setSearchValue={setSearchValue}
        selectedBranch={selectedBranch} 
        setSelectedBranch={setSelectedBranch} 
        selectedMenuType={selectedMenuType} 
        setSelectedMenuType={setSelectedMenuType} 
      />
    </div>
  );
};

export default Menus;
