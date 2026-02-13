import { columns } from '../../../components/rooms/category/categoryColumns';
import { DataTable } from '../../../components/rooms/category/data-table';
import { MenuCategory } from '@/types';
import Breadcrumbs from '@/components/breadcrumbs';
import { useEffect, useState } from 'react';
import { getAllMenuCategories } from '@/api/categoryApi';

const Categories = () => {
  const [data, setData] = useState<MenuCategory[] | null>(null);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchValue, setSearchValue] = useState<string>('');
  const [searchField, setSearchField] = useState<string>('categoryName');
  const [selectedBranch, setSelectedBranch] = useState<string | undefined>(
    undefined
  );

  const fetchData = async (branchId?: string) => {
    try {
      const result = await getAllMenuCategories(
        currentPage,
        searchValue,
        searchField,
        branchId
      );
      console.log(result, 'Full Api Response');
      if (result) {
        setData(result.menuCategories); // Ensure `menuCategories` exists
        setTotalPages(result.totalPages);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  // useEffect(() => {
  //   fetchData();
  //   // fetchRoles();
  // }, [currentPage, searchValue, searchField, totalPages]);

  useEffect(() => {
    fetchData(selectedBranch);
  }, [currentPage, searchValue, searchField, selectedBranch]);

  return (
    <div className="flex flex-col space-y-4 md:px-3">
      <Breadcrumbs
        items={[
          { label: 'Menu Management', href: '/menu' },
          { label: 'Category', href: '/category', isCurrent: true },
        ]}
      />
      <DataTable
        columns={columns}
        data={data || []}
        totalPages={totalPages}
        currentPage={currentPage}
        setPage={setCurrentPage}
        totalMenuCategories={data?.length || 0}
        fetchMenuCategories={fetchData} // Pass fetchMenuCategories as a prop
        searchValue={searchValue}
        searchField={searchField}
        setSelectedBranch={setSelectedBranch}
        setSearchField={setSearchField}
        setSearchValue={setSearchValue}
      />
    </div>
  );
};

export default Categories;
