import { useState, useEffect } from 'react';
import { columns } from '../../../components/reservations/column';
import { DataTable } from '../../../components/reservations/data-table';
import { Reservation } from '@/types';
import CustomPuffLoader from '@/components/CustomPuffLoader';
import Breadcrumbs from '@/components/breadcrumbs';
import api from '@/lib/axiosAuth';

const Confirmed = () => {
  const [data, setData] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const fetchData = async (page: number = 1): Promise<void> => {
    setLoading(true);
    try {
      const response = await api.get('/confirmOrders', {
        params: { page, limit: 10 },
      });

      console.log('Fetched orders:', response.data);

      const { confirmOrders = [], pagination = { totalPages: 1 } } =
        response.data?.data?.data || {};

      setData(confirmOrders);
      setTotalPages(pagination.totalPages);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(currentPage);
  }, [currentPage]);

  if (loading) {
    return <CustomPuffLoader />;
  }

  return (
    <div className="flex flex-col space-y-4 xl:px-1 md:px-0 w-[80vw] mx-auto max-w-[1800px]">
      <Breadcrumbs
        items={[
          { label: 'Order Management', href: '/orders-management' },
          { label: 'Confirmed', href: '/orders-management', isCurrent: true },
        ]}
      />
      <DataTable
        columns={columns}
        data={data}
        totalPages={totalPages}
        currentPage={currentPage}
        setPage={setCurrentPage}
        fetchData={fetchData}
        totalData={data.length}
      />
    </div>
  );
};

export default Confirmed;
