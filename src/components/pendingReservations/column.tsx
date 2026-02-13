import { ColumnDef, Row } from '@tanstack/react-table';
import { formatTime, formatTimestamp } from '@/lib/utils';
import { PendingReservations } from '@/types';
import { FileInput, Trash2 } from 'lucide-react';
import { ConfirmDialog } from '@/components/DeleteBox';
import { Tooltip } from 'react-tooltip';
import 'react-tooltip/dist/react-tooltip.css';
import OrderDetailImg from '../../assets/images/Category/meal 1.png'
import { deletePendingReservation } from '@/api/pendingReservationApi';
import { HiOutlineInformationCircle } from 'react-icons/hi2';
import { Badge } from '../ui/badge';

declare module '@tanstack/react-table' {
  interface TableMeta<TData> {
    fetchPendingReservations?: () => void;
  }
}
const dateRangeFilterFn = (
  row: Row<PendingReservations>,
  columnId: string,
  filterValue: { gte: string; lte: string }
) => {
  const cellValue = row.getValue(columnId) as string;
  return cellValue >= filterValue.gte && cellValue <= filterValue.lte;
};

export const columns: ColumnDef<PendingReservations>[] = [
  {
    accessorKey: 'customerName',
    header: 'Name',
    cell: ({ row }) => `${row.getValue("customerName")}`,

  },
  {
    accessorKey: 'customerNo',
    header: 'No Customer',
    cell: ({ row }) => `${row.getValue("customerNo")}`,
  },
  // {
  //   accessorKey: 'customer.contactNo',
  //   header: 'Contact Number',
  //   filterFn: 'includesString',
  // },
  {
    accessorKey: 'checkIn',
    header: 'Check In Date',
    cell: ({ row }) => <div>{formatTimestamp(row.getValue('checkIn'))}</div>,
    filterFn: (row, columnId, filterValue) =>
      dateRangeFilterFn(
        row,
        columnId,
        filterValue as { gte: string; lte: string }
      ),
  },
  {
    accessorKey: 'time',
    header: 'Time',
    cell: ({ row }) => <div>{formatTime(row.getValue('time'))}</div>,
  },
  // {
  //   accessorKey: 'roomCategoryDetails',
  //   header: 'Room Category',
  //   cell: ({ row }) => {
  //     const roomCategories = row.original.roomCategoryDetails;

  //     if (roomCategories && roomCategories.length > 0) {
  //       // Join all room category names into a single line
  //       const roomCategoryNames = roomCategories
  //         .map((categoryDetail: any) => categoryDetail.roomCategoryId?.categoryName || 'N/A')
  //         .join(', ');

  //       return (
  //         <div
  //           style={{
  //             whiteSpace: 'nowrap',
  //             overflow: 'hidden',
  //             textOverflow: 'ellipsis',
  //             maxWidth: '150px', // Adjust this as needed
  //           }}
  //           title={roomCategoryNames} // Tooltip for full text on hover
  //         >
  //           {roomCategoryNames}
  //         </div>
  //       );
  //     } else {
  //       return <div>No Room Category</div>;
  //     }
  //   },
  // },

  // {
  //   accessorKey: 'roomCount',
  //   header: 'No of Room(s)',
  // },
  // {
  //   accessorKey: 'guestCount',
  //   header: 'No Of Guest(s)',
  //   cell: ({ row }) => {
  //     const guestCountAdult = parseInt(row.original.guestCountAdult, 10);
  //     const guestCountChild = parseInt(row.original.guestCountChild, 10);
  //     const totalGuests = guestCountAdult + guestCountChild;
  //     return <div>{totalGuests}</div>;
  //   },
  // },
  {
    accessorKey: 'contactNo',
    header: 'Contact Number',
    cell: ({ row }) => `${row.getValue("contactNo")}`,
  },
  {
    accessorKey: 'orderType',
    header: 'Order Type',
    cell: ({ row }) => `${row.getValue("orderType")}`,
  },
  {
    accessorKey: 'orderDetails',
    header: 'Order Details',  // Changed to Order Details
    cell: ({ row }) => {
      const orderDetails = row.getValue('orderDetails') as string;

      return (
        <div className="flex items-center ml-6 space-x-2">
          <img
            src={OrderDetailImg}
            alt="Order details"
            className="cursor-pointer w-7 h-7"
            data-tooltip-id={`order-details-${row.getValue('orderId')}`}
          />

          {/* Tooltip dialog that shows order details on hover */}
          <Tooltip 
            id={`order-details-${row.getValue('orderId')}`}
            place="bottom"
            className="tooltip-with-arrow"
            //effect="solid"
          >
            <div className="p-2">
              <h4 className="font-semibold text-black">Order Details</h4>
              <p className='text-black'>{orderDetails}</p>
            </div>
          </Tooltip>
        </div>
      );
    },
  },
  {
    accessorKey: 'location',  
    header: 'Location',
    cell: ({ row }) => {
      const location = row.getValue('location') as string;
      const tableOrRoomNo = row.getValue('tableOrRoomNo') as string; // Assuming this field holds either Table No or Room No.
  
      return (
        <div className="flex items-center justify-between">
          <span>{location}</span>
  
          {/* Icon with tooltip trigger */}
          <HiOutlineInformationCircle
            className="w-5 h-5 text-gray-500 cursor-pointer"
            data-tooltip-id={`location-info-${row.getValue('orderId')}`}
          />
  
          {/* Tooltip that shows Table No or Room No on hover */}
          <Tooltip
            id={`location-info-${row.getValue('orderId')}`}
            place="bottom"
            className="tooltip-with-arrow"
          >
            <div className="p-2">
              {/* <h4 className="font-semibold text-black">Details</h4> */}
              {location === 'In Restaurant' ? (
                <p className='text-black font-inter'>Table No {tableOrRoomNo}</p>
              ) : location === 'In Hotel' ? (
                <p className='text-black font-inter'>Room No {tableOrRoomNo}</p>
              ) 
              : (
                <p className='text-black font-inter'>No additional info available</p>
              )}
            </div>
          </Tooltip>
        </div>
      );
    },
  },
  {
    accessorKey: 'paymentStatus',
    header: 'Payment Status',  // Changed to Payment Status
    cell: ({ row }) => {
      const paymentStatus: string = row.getValue('paymentStatus');

      const badgeColor =
        paymentStatus === 'Paid'
          ? 'bg-[#E7F8F0] text-[#179D5F]'
          : paymentStatus === 'Unpaid'
            ? 'bg-[#FEECEB] text-[#F83023]'
            : 'bg-[#E8F1FD] text-[#173D9D]';

      return (
        <Badge
          className={`${badgeColor} w-[72px] flex items-center justify-center`}
        >
          <span className="text-center">{paymentStatus}</span>
        </Badge>
      );
    },
  },
  {
    id: 'actions',
    header: 'Action',
    cell: ({ row, table }) => {
      const reservation = row.original;

      const handleDelete = async () => {
        try {
          await deletePendingReservation(reservation._id);

      
          if (table.options.meta?.fetchPendingReservations) {
            table.options.meta.fetchPendingReservations();
          }
        } catch (error: any) {
          console.error('Error during activity deletion:', error);
      
        }
      };

      return (
        <div className='flex flex-row items-center space-x-1'>
          <FileInput
            className='text-buttonColor hover:opacity-75 w-5'
            data-tooltip-id='my-tooltip-1'
          />

          <Tooltip
            id='my-tooltip-1'
            place='bottom'
            content='Go to reservation'
            style={{
              backgroundColor: '#FFFFFF',
              color: '#000000',
              boxShadow: '0px 0px 8px rgba(0, 0, 0, 0.5)',
            }}
          />


          <>
            <ConfirmDialog
              triggerButtonContent={
                <Trash2 className='text-buttonColor hover:opacity-75 w-5' />
              }
              dialogTitle='Are you sure you want to delete Order ?'
              onConfirm={handleDelete}
              triggerButtonProps={{
                variant: 'ghost',
                className: 'p-0 hover:bg-transparent ',
                onClick: (e) => e.stopPropagation(),
              }}
            />
          </>

        </div>
      );
    },
  },
];
