// import React, { useState, useEffect } from 'react';
// import { useForm } from 'react-hook-form';
// import CustomButton from '@/components/buttons/CustomButton';
// import PaymentDetailsModelContainer from '@/components/invoice/PaymentDetailsModelContainer';
// import CustomLabel from '@/components/customComponents/CustomLabel';
// import Dropdown from '@/components/Dropdown';
// import IncrementDecrement from '@/components/reservations/IncrementDecrement';
// import { Button } from '@/components/ui/button';
// import { X } from 'lucide-react';
// import api from '@/lib/axiosAuth';

// interface MenuItem {
//   menu: string;
//   price: number;
//   quantity: number;
// }

// interface PaymentDetailsModelProps {
//   onClose?: () => void;
// }

// const PaymentDetailsModel: React.FC<PaymentDetailsModelProps> = ({
//   onClose,
// }) => {
//   const { register, setValue, watch, reset } = useForm();
//   const [orderDetails, setOrderDetails] = useState<MenuItem[]>([]);
//   const [menuItems, setMenuItems] = useState<MenuItem[]>([]);

//   const quantity = watch('quantity') || 1;
//   const selectedMenu = watch('menu');

//   useEffect(() => {
//     const fetchMenuItems = async () => {
//       try {
//         const response = await api.get('/menus');

//         const fetchedItems = response.data.data?.menus?.map((item: any) => ({
//           menu: item.foodName,
//           price: parseFloat(item.price),
//         }));

//         if (fetchedItems) {
//           setMenuItems(fetchedItems);
//         } else {
//           console.error('No menus found in response');
//         }
//       } catch (error) {
//         console.error('Error fetching menu items:', error);
//       }
//     };

//     fetchMenuItems();
//   }, []);

//   const handleMenuSelect = (value: string) => {
//     const selectedMenuItem = menuItems.find((item) => item.menu === value);
//     if (selectedMenuItem) {
//       const existingItem = orderDetails.find((item) => item.menu === value);
//       if (existingItem) {
//         setOrderDetails(
//           orderDetails.map((item) =>
//             item.menu === value ? { ...item, quantity: quantity } : item
//           )
//         );
//       } else {
//         setOrderDetails([...orderDetails, { ...selectedMenuItem, quantity }]);
//       }
//     }
//   };

//   const handleQuantityChange = (newQuantity: number) => {
//     const updatedOrders = orderDetails.map((item) =>
//       item.menu === selectedMenu ? { ...item, quantity: newQuantity } : item
//     );
//     setOrderDetails(updatedOrders);
//     setValue('quantity', newQuantity);
//   };

//   const removeMenuItem = (index: number) => {
//     setOrderDetails(orderDetails.filter((_, i) => i !== index));
//   };

//   const calculateTotalAmount = () => {
//     return orderDetails.reduce(
//       (total, item) => total + item.price * item.quantity,
//       0
//     );
//   };

//   const handleCancel = () => {
//     reset();
//     setOrderDetails([]);
//   };

//   return (
//     <PaymentDetailsModelContainer
//       open={true}
//       onOpenChange={onClose}
//       headerClassName="bg-black p-4 text-white text-lg font-inter rounded-t-lg"
//       title="Pre Bill Generate"
//     >
//       <div className="w-full h-full p-4 overflow-auto">
//         <div className="flex flex-col w-full space-y-4">
//           <div className="flex gap-6">
//             <div className="flex flex-col w-3/5 space-y-1">
//               <CustomLabel name="Menu" htmlFor="menu" textSizeClass="text-sm" />
//               <Dropdown
//                 id="menu"
//                 options={menuItems.map((item) => item.menu)}
//                 placeholder="Select Your Order"
//                 value={selectedMenu}
//                 onChange={(value) => {
//                   setValue('menu', value);
//                   handleMenuSelect(value);
//                 }}
//               />
//             </div>
//             <div className="flex flex-col w-2/5 space-y-1">
//               <CustomLabel
//                 name="Quantity"
//                 htmlFor="quantity"
//                 textSizeClass="text-sm"
//               />
//               <IncrementDecrement
//                 id="quantity"
//                 min={1}
//                 max={10}
//                 step={1}
//                 register={register}
//                 setValue={setValue}
//                 value={quantity}
//                 onChange={handleQuantityChange}
//               />
//             </div>
//           </div>
//           <div className="flex flex-col mt-4">
//             {orderDetails.length > 0 && (
//               <div className="p-4 space-y-4 rounded-xl border border-[#C4C4C4]">
//                 <table className="w-full text-left">
//                   <tbody>
//                     {orderDetails.map((order, index) => (
//                       <tr key={index}>
//                         <div className="flex items-center justify-between">
//                           <td className="py-5 text-sm text-gray-600">
//                             {order.menu}
//                           </td>
//                           <td className="py-5 text-sm text-gray-600">
//                             ${order.price}
//                           </td>
//                           <td className="py-5 text-sm text-gray-600">
//                             {order.quantity}
//                           </td>
//                           <td className="py-2 text-sm text-gray-600">
//                             <Button
//                               type="button"
//                               onClick={() => removeMenuItem(index)}
//                               className="flex text-gray-600 bg-transparent hover:bg-transparent hover:opacity-75"
//                             >
//                               <X className="w-4 h-4" />
//                             </Button>
//                           </td>
//                         </div>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             )}
//           </div>
//           <div className="flex items-center justify-between w-full mt-8">
//             <div className="flex justify-between gap-20 p-3 border w-fit">
//               <CustomLabel
//                 name="Total Amount"
//                 htmlFor="totalAmount"
//                 textSizeClass="text-sm"
//               />
//               <span className="text-sm">
//                 ${calculateTotalAmount().toFixed(2)}
//               </span>
//             </div>
//             <div>
//               <CustomButton
//                 name="Cancel"
//                 color="[#C3375F]"
//                 type="reset"
//                 onClick={handleCancel}
//               />
//             </div>
//           </div>
//         </div>
//       </div>
//     </PaymentDetailsModelContainer>
//   );
// };

// export default PaymentDetailsModel;



import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import PaymentDetailsModelContainer from '@/components/invoice/PaymentDetailsModelContainer';
import CustomLabel from '@/components/customComponents/CustomLabel';
import Dropdown from '@/components/Dropdown';
import IncrementDecrement from '@/components/reservations/IncrementDecrement';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import api from '@/lib/axiosAuth';

interface MenuItem {
  menu: string;
  price: number;
  quantity: number;
}

interface PaymentDetailsModelProps {
  onClose?: () => void;
}

const PaymentDetailsModel: React.FC<PaymentDetailsModelProps> = ({
  onClose,
}) => {
  const { register, setValue, watch, reset, handleSubmit } = useForm();
  const [orderDetails, setOrderDetails] = useState<MenuItem[]>([]);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);

  const quantity = watch('quantity') || 1;
  const selectedMenu = watch('menu');

  useEffect(() => {
    const fetchMenuItems = async () => {
      try {
        const response = await api.get('/menus');
        const fetchedItems = response.data.data?.menus?.map((item: any) => ({
          menu: item.foodName,
          price: parseFloat(item.price),
          quantity: 1, // default quantity
        }));
        if (fetchedItems) {
          setMenuItems(fetchedItems);
        } else {
          console.error('No menus found in response');
        }
      } catch (error) {
        console.error('Error fetching menu items:', error);
      }
    };

    fetchMenuItems();
  }, []);

  const handleMenuSelect = (value: string) => {
    setValue('menu', value);
  };


  const addOrder = () => {
    const selectedMenuItem = menuItems.find(
      (item) => item.menu === selectedMenu
    );
    if (selectedMenuItem) {
      const existingItemIndex = orderDetails.findIndex(
        (item) => item.menu === selectedMenu
      );
      if (existingItemIndex !== -1) {
        const updatedOrderDetails = orderDetails.map((item, index) =>
          index === existingItemIndex ? { ...item, quantity: quantity } : item
        );
        setOrderDetails(updatedOrderDetails);
      } else {
        setOrderDetails([...orderDetails, { ...selectedMenuItem, quantity }]);
      }
    }
  
    reset({
      menu: '', 
      quantity: 1, 
    });
  };
  
  const removeMenuItem = (index: number) => {
    setOrderDetails(orderDetails.filter((_, i) => i !== index));
  };

  const calculateTotalAmount = () => {
    return orderDetails.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  };

  const handleCancel = () => {
    reset();
    setOrderDetails([]);
  };

  return (
    <PaymentDetailsModelContainer
      open={true}
      onOpenChange={onClose}
      headerClassName="bg-black p-4 text-white text-lg font-inter rounded-t-lg"
      title="Pre Bill Generate"
    >
      <div className="w-full max-h-[650px] p-4 overflow-auto">
        <form onSubmit={handleSubmit(addOrder)}>
          <div className="flex flex-col w-full space-y-4">
            <div className="flex gap-6">
              <div className="flex flex-col w-3/5 space-y-1">
                <CustomLabel
                  name="Menu"
                  htmlFor="menu"
                  textSizeClass="text-sm"
                />
                <Dropdown
                  id="menu"
                  options={menuItems.map((item) => item.menu)}
                  placeholder="Select Your Order"
                  value={selectedMenu}
                  onChange={handleMenuSelect}
                />
              </div>
              <div className="flex flex-col w-2/5 space-y-1">
                <CustomLabel
                  name="Quantity"
                  htmlFor="quantity"
                  textSizeClass="text-sm"
                />
                <IncrementDecrement
                  id="quantity"
                  min={1}
                  max={10}
                  step={1}
                  register={register}
                  setValue={setValue}
                  value={quantity}
                />
              </div>
            </div>
          </div>
          <div className="flex flex-col mt-4">
            {orderDetails.length > 0 && (
              <div className="p-4 space-y-4 rounded-xl border border-[#C4C4C4] max-h-[450px] overflow-y-auto">
                <table className="w-full text-left">
                  <tbody>
                    {orderDetails.map((order, index) => (
                      <tr key={index} className="border-b">
                        <td className="px-2 py-5 text-sm text-gray-600">
                          {order.menu}
                        </td>
                        <td className="px-2 py-5 text-sm text-gray-600">
                          ${order.price.toFixed(2)}
                        </td>
                        <td className="flex items-center justify-between px-2 py-5 text-sm text-gray-600">
                          {order.quantity}
                          <Button
                            type="button"
                            onClick={() => removeMenuItem(index)}
                            className="p-1 ml-4 text-gray-600 bg-transparent rounded hover:bg-gray-100"
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <div className="flex items-center justify-between w-full mt-8">
              <div className="flex justify-between gap-20 p-3 border w-fit">
                <CustomLabel
                  name="Total Amount"
                  htmlFor="totalAmount"
                  textSizeClass="text-sm"
                />
                <span className="text-sm">
                  ${calculateTotalAmount().toFixed(2)}
                </span>
              </div>

              <div className="flex gap-3">
                <Button className="items-center py-4 space-x-2 font-medium w-28 text-customSlate font-inter">
                  <span className="text-xs text-white font-inter">Add</span>
                </Button>

                <Button
                  variant="outline"
                  className="items-center py-4 space-x-2 font-medium w-28 text-customSlate font-inter"
                  onClick={handleCancel}
                >
                  <span className="text-xs font-inter xl:text-sm">Cancel</span>
                </Button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </PaymentDetailsModelContainer>
  );
};

export default PaymentDetailsModel;