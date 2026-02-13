import { ConfirmDialog } from '@/components/DeleteBox';
import api from '@/lib/axiosAuth';
import { PendingOrders } from '@/types';
import { ColumnDef } from '@tanstack/react-table';
import { Eye, FilePenLine, SquareCheckBig, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Badge } from '../ui/badge';
import OrderDetailImg from '../../assets/images/Category/meal 1.png';
import { Tooltip } from 'react-tooltip';
import 'react-tooltip/dist/react-tooltip.css';
import { HiOutlineInformationCircle } from 'react-icons/hi2';

interface DeleteResponse {
  message: string;
}

export const columns: ColumnDef<PendingOrders>[] = [
  {
    accessorKey: 'customerName',
    header: 'Name', // Changed to Order
    cell: ({ row }) => `${row.getValue('customerName')}`,
  },
  {
    accessorKey: 'customerNo',
    header: 'No Customer', // Changed to Customer Name
    cell: ({ row }) => `${row.getValue('customerNo')}`,
  },
  {
    accessorKey: 'checkIn', // Assuming you have an order type field
    header: 'Check In Date', // Changed to Order Type
    cell: ({ row }) => `${row.getValue('checkIn')}`,
  },
  {
    accessorKey: 'time', // Assuming you have an order type field
    header: 'Time', // Changed to Order Type
  },
  {
    accessorKey: 'contactNo',
    header: 'Contact Number', // Changed to Order
    cell: ({ row }) => `${row.getValue('contactNo')}`,
  },
  {
    accessorKey: 'orderType',
    header: 'Order Type', // Changed to Order
    cell: ({ row }) => `${row.getValue('orderType')}`,
  },
  {
    accessorKey: 'orderDetails',
    header: 'Order Details', // Changed to Order Details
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
              <p className="text-black">{orderDetails}</p>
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
                <p className="text-black font-inter">
                  Table No {tableOrRoomNo}
                </p>
              ) : location === 'In Hotel' ? (
                <p className="text-black font-inter">Room No {tableOrRoomNo}</p>
              ) : (
                <p className="text-black font-inter">
                  No additional info available
                </p>
              )}
            </div>
          </Tooltip>
        </div>
      );
    },
  },

  //   {
  //     accessorKey: 'amount',  // Assuming you have an amount field
  //     header: 'Amount',  // Changed to Amount
  //     cell: ({ row }) => `$${row.getValue('amount').toFixed(2)}`,
  //   },
  //   {
  //     accessorKey: 'orderStatus',
  //     header: 'Order Status',  // Changed to Order Status
  //     cell: ({ row }) => {
  //       const orderStatus: string = row.getValue('orderStatus');

  //       const badgeColor =
  //         orderStatus === 'Pending'
  //           ? 'bg-[#E7F8F0] text-[#179D5F]'
  //           : orderStatus === 'Delivery'
  //             ? 'bg-[#E8F1FD] text-[#2170DD]'
  //             : 'bg-[#ffea99] text-[#173D9D]';

  //       return (
  //         <Badge
  //           className={`${badgeColor} w-[72px] flex items-center justify-center`}
  //         >
  //           <span className="text-center">{orderStatus}</span>
  //         </Badge>
  //       );
  //     },
  //   },
  {
    accessorKey: 'paymentStatus',
    header: 'Payment Status', // Changed to Payment Status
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
    header: 'Action', // No change needed
    cell: ({ row }) => {
      const reservation = row.original;
      const navigate = useNavigate();

      const handleDelete = async () => {
        try {
          await api.delete<DeleteResponse>(`/reservations/${reservation._id}`);
        } catch (error: any) {
          // Handle error
        }
      };

      return (
        <div className="flex flex-row items-center justify-start space-x-2">
          {reservation.paymentStatus !== 'Paid' && (
            <SquareCheckBig className="w-5 text-buttonColor hover:opacity-75" />
          )}
          <Eye
            className="text-buttonColor hover:opacity-75"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/reservations/${reservation._id}`);
            }}
          />
          <FilePenLine
            className="w-5 text-buttonColor hover:opacity-75"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/reservations/${reservation._id}/edit`);
            }}
          />
          <ConfirmDialog
            triggerButtonContent={
              <Trash2 className="w-5 text-buttonColor hover:opacity-75" />
            }
            dialogTitle="Are you sure you want to delete this reservation?"
            onConfirm={handleDelete}
            triggerButtonProps={{
              variant: 'ghost',
              className: 'p-0 hover:bg-transparent',
              onClick: (e) => e.stopPropagation(),
            }}
          />
        </div>
      );
    },
  },
];
