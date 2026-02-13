import { ConfirmDialog } from '@/components/DeleteBox';
import api from '@/lib/axiosAuth';
import { Reservation } from '@/types';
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

export const columns: ColumnDef<Reservation>[] = [
  {
    accessorKey: 'orderId',
    header: 'Order ID',
    cell: ({ row }) => `#${row.getValue<string>('orderId')}`,
  },
  {
    accessorKey: 'customer.firstName',
    header: 'Customer Name',
  },
  {
    accessorKey: 'orderType',
    header: 'Order Type',
  },
  // {
  //   accessorKey: 'location',
  //   header: 'Location',
  //   cell: ({ row }) => {
  //     const location = row.getValue<string>('location');
  //     const tableOrRoomNo = row.getValue<string>('tableOrRoomNo');

  //     return (
  //       <div className="flex items-center justify-between">
  //         <span>{location}</span>
  //         <HiOutlineInformationCircle
  //           className="w-5 h-5 text-gray-500 cursor-pointer"
  //           data-tooltip-id={`location-info-${row.getValue<string>('orderId')}`}
  //         />
  //         <Tooltip
  //           id={`location-info-${row.getValue<string>('orderId')}`}
  //           place="bottom"
  //           className="tooltip-with-arrow"
  //         >
  //           <div className="p-2">
  //             {location === 'In Restaurant' ? (
  //               <p className="text-black font-inter">
  //                 Table No {tableOrRoomNo}
  //               </p>
  //             ) : location === 'In Hotel' ? (
  //               <p className="text-black font-inter">Room No {tableOrRoomNo}</p>
  //             ) : (
  //               <p className="text-black font-inter">
  //                 No additional info available
  //               </p>
  //             )}
  //           </div>
  //         </Tooltip>
  //       </div>
  //     );
  //   },
  // },
  {
    accessorKey: 'location',
    header: 'Location',
    cell: ({ row }) => {
      const location = row.getValue<string>('location');
      const tableNo = row.original.tableNo;
      const roomNo = row.original.roomNo;
      const deliveryAddress = row.original.deliveryAddress;

      return (
        <div className="flex items-center justify-between">
          <span>{location}</span>
          <HiOutlineInformationCircle
            className="w-5 h-5 text-gray-500 cursor-pointer"
            data-tooltip-id={`location-info-${row.getValue<string>('orderId')}`}
          />
          <Tooltip
            id={`location-info-${row.getValue<string>('orderId')}`}
            place="bottom"
            className="tooltip-with-arrow"
          >
            <div className="p-2">
              {location === 'In Restaurant' ? (
                <p className="text-black font-inter">
                  <strong>Table No:</strong> {tableNo || 'N/A'}
                </p>
              ) : location === 'In Hotel' ? (
                <p className="text-black font-inter">
                  <strong>Room No:</strong> {roomNo || 'N/A'}
                </p>
              ) : (
                <p className="text-black font-inter">
                  <strong>Address:</strong> {deliveryAddress || 'N/A'}
                </p>
              )}
            </div>
          </Tooltip>
        </div>
      );
    },
  },
  // {
  //   accessorKey: 'orderDetails',
  //   header: 'Order Details',
  //   cell: ({ row }) => (
  //     <div className="flex items-center ml-6 space-x-2">
  //       <img
  //         src={OrderDetailImg}
  //         alt="Order details"
  //         className="cursor-pointer w-7 h-7"
  //         data-tooltip-id={`order-details-${row.getValue<string>('orderId')}`}
  //       />
  //       <Tooltip
  //         id={`order-details-${row.getValue<string>('orderId')}`}
  //         place="bottom"
  //         className="tooltip-with-arrow"
  //       >
  //         <div className="p-2">
  //           <h4 className="font-semibold text-black">Order Details</h4>
  //           <p className="text-black">{row.getValue<string>('orderDetails')}</p>
  //         </div>
  //       </Tooltip>
  //     </div>
  //   ),
  // },
  {
    accessorKey: 'orderDetails',
    header: 'Order Details',
    cell: ({ row }) => {
      const menuDetails = row.original.menuDetails || [];

      const total = menuDetails.reduce(
        (acc, item) =>
          acc +
          parseFloat(item.price || '0') * parseFloat(item.quantity || '0'),
        0
      );

      return (
        <div className="flex items-center ml-6 space-x-2">
          <img
            src={OrderDetailImg}
            alt="Order details"
            className="cursor-pointer w-7 h-7"
            data-tooltip-id={`order-details-${row.getValue<string>('orderId')}`}
          />
          <Tooltip
            id={`order-details-${row.getValue<string>('orderId')}`}
            place="bottom"
            className="tooltip-with-arrow"
          >
            <div className="p-2">
            {menuDetails.length > 0 ? (
                <ul>
                  {menuDetails.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-center justify-between gap-4"
                    >
                      <div>
                        {item.menuId?.foodName || 'N/A'} x {item.quantity}
                      </div>
                      <div>
                        $
                        {(
                          parseFloat(item.price) * parseFloat(item.quantity)
                        ).toFixed(2)}
                      </div>
                    </li>
                  ))}
                  <hr className="my-2 border-black" /> {/* Horizontal line */}
                  <li className="flex justify-between">
                    <strong>Total:</strong>
                    <span>$ {total.toFixed(2)}</span> {/* Display total */}
                  </li>
                </ul>
              ) : (
                <p>No menu items available</p>
              )}
            </div>
          </Tooltip>
        </div>
      );
    },
  },
  // {
  //   accessorKey: 'amount',
  //   header: 'Amount',
  //   cell: ({ row }) => {
  //     const amount = parseFloat(row.getValue('amount'));
  //     return !isNaN(amount) ? amount.toFixed(2) : 'N/A';
  //   },
  // },
  {
    accessorKey: 'amount',
    header: 'Amount',
    cell: ({ row }) => {
      const menuDetails = row.original.menuDetails || [];
      const productDetails = row.original.productDetails || [];

      const orderTotal = menuDetails.reduce((total, item) => {
        return (
          total +
          parseFloat(item.price || '0') * parseFloat(item.quantity || '1')
        );
      }, 0);

      const additionalProductTotal = productDetails.reduce((total, product) => {
        return total + parseFloat(product.productPrice || '0');
      }, 0);

      const totalAmount = orderTotal + additionalProductTotal;
      return !isNaN(totalAmount) ? `$ ${totalAmount.toFixed(2)}` : 'N/A';
    },
  },
  {
    accessorKey: 'paymentStatus',
    header: 'Payment Status',
    cell: ({ row }) => {
      const paymentStatus = row.getValue<string>('paymentStatus');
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
    accessorKey: 'orderStatus',
    header: 'Order Status',
    cell: ({ row }) => {
      const orderStatus = row.getValue<string>('orderStatus');
      const badgeColor =
        orderStatus === 'Complete'
          ? 'bg-[#E7F8F0] text-[#179D5F]'
          : orderStatus === 'Delivery'
          ? 'bg-[#ffea99] text-[#000000]'
          : 'bg-[#E8F1FD] text-[#173D9D]';

      return (
        <Badge
          className={`${badgeColor} w-[72px] flex items-center justify-center`}
        >
          <span className="text-center">{orderStatus}</span>
        </Badge>
      );
    },
  },
  {
    id: 'actions',
    header: 'Action',
    cell: ({ row }) => {
      const reservation = row.original;
      const navigate = useNavigate();

      const handleDelete = async () => {
        try {
          await api.delete<DeleteResponse>(`/confirmOrders/${reservation._id}`);
        } catch (error) {
          console.error('Error deleting reservation:', error);
        }
      };

      return (
        <div className="flex flex-row items-center space-x-2">
          {reservation.paymentStatus !== 'Paid' && (
            <SquareCheckBig className="w-5 cursor-pointer text-buttonColor hover:opacity-75" />
          )}
          <Eye
            className="cursor-pointer text-buttonColor hover:opacity-75"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/orders-management/${reservation._id}`);
            }}
          />
          <FilePenLine
            className="w-5 cursor-pointer text-buttonColor hover:opacity-75"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/orders-management/${reservation._id}/edit`);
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
