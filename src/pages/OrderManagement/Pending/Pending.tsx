import Breadcrumbs from '@/components/breadcrumbs';
import { useEffect, useState } from 'react';
import { columns } from '../../../components/pendingReservations/column';
import { DataTable } from '../../../components/pendingReservations/data-table';
import { getAllPendingReservations } from '@/api/pendingReservationApi';
import { PendingReservations } from '@/types';

const PendingReservation = () => {
  const [data, setData] = useState<PendingReservations[]>([]);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [searchValue, setSearchValue] = useState<string>('');
  const [searchField, setSearchField] = useState<string>('customerFirstName');

  const hardcodedReservations: PendingReservations[] = [
    {
      _id: '001',
      customerName: 'Alexander',
      customerNo: '001',
      checkIn: new Date('2024-09-19'),
      time: '20:00',
      contactNo: '0987654321',
      orderType: 'Take Away',
      orderDetails: '2x Burger, 1x Coke',
      location: 'In Restaurant',
      paymentStatus: 'Unpaid',
      roomCategoryDetails: undefined,
      reservationId: '',
      checkOut: new Date('2024-09-19'),
      roomCount: '',
      guestCountAdult: '',
      guestCountChild: '',
      roomType: '',
      roomCategory: '',
      activities: '',
      roomNo: '',
      firstName: '',
      nic: '',
      availableRooms: '',
      price: '',
      billNo: '',
      note: '',
    },
    {
      _id: '002',
      customerName: 'Lathini',
      customerNo: '002',
      checkIn: new Date('2024-09-29'),
      time: '8:00 PM',
      contactNo: '0987654311',
      orderType: 'Dine In',
      orderDetails: '2x Burger, 1x Coke',
      location: 'Hotel',
      paymentStatus: 'Paid',
      roomCategoryDetails: undefined,
      reservationId: '',
      checkOut: new Date('2024-09-19'),
      roomCount: '',
      guestCountAdult: '',
      guestCountChild: '',
      roomType: '',
      roomCategory: '',
      activities: '',
      roomNo: '',
      firstName: '',
      nic: '',
      availableRooms: '',
      price: '',
      billNo: '',
      note: '',
    },
    {
      _id: '003',
      customerName: 'Liviru',
      customerNo: '003',
      checkIn: new Date('2024-05-19'),
      time: '6:00 PM',
      contactNo: '0987654321',
      orderType: 'Take Away',
      orderDetails: '2x Burger, 1x Coke',
      location: 'In Restaurant',
      paymentStatus: 'Unpaid',
      roomCategoryDetails: undefined,
      reservationId: '',
      checkOut: new Date('2024-09-19'),
      roomCount: '',
      guestCountAdult: '',
      guestCountChild: '',
      roomType: '',
      roomCategory: '',
      activities: '',
      roomNo: '',
      firstName: '',
      nic: '',
      availableRooms: '',
      price: '',
      billNo: '',
      note: '',
    },
  ];

  // const fetchPendingReservations = async () => {
  //   try {
  //     const response = await getAllPendingReservations(
  //       currentPage,
  //       searchValue,
  //       searchField
  //     );
  //     setData(response.pendingReservations);
  //     setTotalPages(response.totalPages);
  //     console.log('test', response);
  //   } catch (error) {
  //     console.error('Error fetching room Categories:', error);
  //   }
  // };
  const fetchPendingReservations = async () => {
    try {
      const response = await getAllPendingReservations(
        currentPage,
        searchValue,
        searchField
      );

      const reservations: PendingReservations[] =
        response.pendingReservations.map((order) => ({
          ...order,
          checkIn: new Date(order.checkIn), // Convert string to Date
          checkOut: new Date(order.checkOut), // Convert string to Date
          roomCategoryDetails: order.roomCategoryDetails || undefined,
          reservationId: order.reservationId || '',
          roomCount: order.roomCount || '',
          guestCountAdult: order.guestCountAdult || '',
          guestCountChild: order.guestCountChild || '',
          roomType: order.roomType || '',
          roomCategory: order.roomCategory || '',
          activities: order.activities || '',
          roomNo: order.roomNo || '',
          firstName: order.firstName || '',
          nic: order.nic || '',
          availableRooms: order.availableRooms || '',
          price: order.price || '',
          billNo: order.billNo || '',
          note: order.note || '',
        }));

      setData(reservations);
      setTotalPages(response.totalPages);
      console.log('test', response);
    } catch (error) {
      console.error('Error fetching room Categories:', error);
    }
  };

  useEffect(() => {
    fetchPendingReservations();
  }, [currentPage, searchValue, searchField]);

  return (
    <div className="flex flex-col space-y-4 xl:px-10 md:px-5">
      <Breadcrumbs
        items={[
          { label: 'Order Management', href: '/orders-management' },
          {
            label: 'Pending',
            href: '/pending-reservations',
            isCurrent: true,
          },
        ]}
      />
      <DataTable
        columns={columns}
        // data={data || []}
        data={hardcodedReservations}
        totalPages={totalPages}
        currentPage={currentPage}
        setPage={setCurrentPage}
        totalPendingReservations={data?.length || 0}
        fetchPendingReservations={fetchPendingReservations}
        searchValue={searchValue}
        searchField={searchField}
        setSearchField={setSearchField}
        setSearchValue={setSearchValue}
      />
    </div>
  );
};

export default PendingReservation;
