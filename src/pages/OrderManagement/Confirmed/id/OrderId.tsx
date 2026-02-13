import { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Breadcrumbs from "@/components/breadcrumbs";
import { Separator } from "@/components/ui/separator";
// import { Button } from '@/components/ui/button';
import CustomLabel from "@/components/customComponents/CustomLabel";
import InputField from "@/components/customComponents/InputField";
import InvoiceButton from "@/components/reservations/InvoiceButton";
import api from "@/lib/axiosAuth";
// import { toast } from 'react-toastify';
import { Label } from "@/components/ui/label";
// import { ConfirmDialog } from '@/components/DeleteBox';
import Invoice from "@/pages/Invoice/Invoice";
import CustomButton from "@/components/buttons/CustomButton";

const OrderId = () => {
  const { id } = useParams<{ id: string }>();
  const [_, setLoading] = useState<boolean>(false);
  const navigate = useNavigate();
  const [order, setOrder] = useState<any>(null);
  const [orderDetails, setOrderDetails] = useState<any[]>([]);
  const [additionalProducts, setAdditionalProducts] = useState<any[]>([]);
  const invoiceRef = useRef<HTMLDivElement>(null);
  const [__, setInvoiceFile] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const response = await api.get(`/confirmOrders/${id}`);
        const data = response.data.data;

        setOrder(data);
        setOrderDetails(data.menuDetails || []);
        setAdditionalProducts(data.productDetails || []);
      } catch (error) {
        console.error("Error fetching order:", error);
        // toast.error('Failed to fetch order details.');
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id]);

  const calculateTotalAmount = () => {
    const orderTotal = orderDetails.reduce(
      (total, order) =>
        total +
        parseFloat(order.price || "0") * parseFloat(order.quantity || "1"),
      0
    );

    const additionalProductTotal = additionalProducts.reduce(
      (total, product) => total + parseFloat(product.productPrice || "0"),
      0
    );

    return orderTotal + additionalProductTotal;
  };

  // const handleComplete = async () => {
  //   try {
  //     const formData = new FormData();
  //     formData.append('id', order._id);
  //     if (invoiceFile) formData.append('invoice', invoiceFile);

  //     const { data } = await api.post(`/reservations/complete`, formData, {
  //       headers: { 'Content-Type': 'multipart/form-data' },
  //     });

  //     toast.success(data.data.message);
  //   } catch (error: any) {
  //     console.error('Error completing order:', error);
  //     toast.error(error.response?.data?.message || 'An error occurred.');
  //   }
  // };

  return (
    <div className="flex flex-col space-y-4 xl:px-10 md:px-5">
      <Breadcrumbs
        items={[
          { label: "Order Management", href: "/orders-management" },
          { label: "Confirmed", href: "/orders-management" },
          { label: "View", href: `/orders-management/${id}`, isCurrent: true },
        ]}
      />

      <form>
        <div className="flex my-4">
          <h1 className="flex text-base font-interBold w-60">Order Details</h1>
          <div className="flex items-center w-full">
            <Separator className="w-full bg-[#5B5B5B] opacity-80" />
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          <div className="flex flex-col w-full space-y-1">
            <CustomLabel
              name="Branch"
              htmlFor="branch"
              textSizeClass="text-sm"
            />
            <InputField
              id="branch"
              value={order?.branchId?.branchName || ""}
              readOnly
            />
          </div>

          <div className="flex flex-col w-full space-y-1">
            <CustomLabel
              name="Order ID"
              htmlFor="orderId"
              textSizeClass="text-sm"
            />
            <InputField id="orderId" value={order?.orderId || ""} readOnly />
          </div>

          <div className="flex flex-col w-full space-y-1">
            <CustomLabel
              name="Order Type"
              htmlFor="orderType"
              textSizeClass="text-sm"
            />
            <InputField
              id="orderType"
              value={order?.orderType || ""}
              readOnly
            />
          </div>

          <div className="flex flex-col w-full space-y-1">
            <CustomLabel
              name="Assigner"
              htmlFor="assigner"
              textSizeClass="text-sm"
            />
            <InputField id="assigner" value={order?.assigner || ""} readOnly />
          </div>

          <div className="flex flex-col w-full space-y-1">
            <CustomLabel
              name="Payment Status"
              htmlFor="paymentStatus"
              textSizeClass="text-sm"
            />
            <InputField
              id="paymentStatus"
              value={order?.paymentStatus || ""}
              readOnly
            />
          </div>

          <div className="flex flex-col w-full space-y-1">
            <CustomLabel
              name="Payment Method"
              htmlFor="paymentMethod"
              textSizeClass="text-sm"
            />
            <InputField
              id="paymentMethod"
              value={order?.paymentMethod || ""}
              readOnly
            />
          </div>

          <div className="flex flex-col w-full space-y-1">
            <CustomLabel
              name="Order Status"
              htmlFor="orderStatus"
              textSizeClass="text-sm"
            />
            <InputField
              id="orderStatus"
              value={order?.orderStatus || ""}
              readOnly
            />
          </div>

          <div className="flex flex-col w-full space-y-1">
            <CustomLabel
              name="Location"
              htmlFor="location"
              textSizeClass="text-sm"
            />
            <InputField id="location" value={order?.location || ""} readOnly />
          </div>

          {/* Conditional Fields Based on Location */}
          {order?.location === "In Hotel" && (
            <div className="flex flex-col space-y-1">
              <CustomLabel
                name="Room No"
                htmlFor="roomNo"
                textSizeClass="text-sm"
              />
              <InputField id="roomNo" value={order?.roomNo || ""} readOnly />
            </div>
          )}

          {order?.location === "In Restaurant" && (
            <>
              <div className="flex flex-col space-y-1">
                <CustomLabel
                  name="Table No"
                  htmlFor="tableNo"
                  textSizeClass="text-sm"
                />
                <InputField
                  id="tableNo"
                  value={order?.tableNo || ""}
                  readOnly
                />
              </div>
              <div className="flex flex-col space-y-1">
                <CustomLabel
                  name="Arrival Time"
                  htmlFor="arrivalTime"
                  textSizeClass="text-sm"
                />
                <InputField
                  id="arrivalTime"
                  value={order?.arrivalTime || ""}
                  readOnly
                />
              </div>
            </>
          )}

          {order?.location === "Delivery Address" && (
            <>
              <div className="flex flex-col space-y-1">
                <CustomLabel
                  name="Address"
                  htmlFor="address"
                  textSizeClass="text-sm"
                />
                <InputField
                  id="address"
                  value={order?.address || ""}
                  readOnly
                />
              </div>
              <div className="flex flex-col space-y-1">
                <CustomLabel
                  name="Departure Time"
                  htmlFor="departureTime"
                  textSizeClass="text-sm"
                />
                <InputField
                  id="departureTime"
                  value={order?.departureTime || ""}
                  readOnly
                />
              </div>
            </>
          )}

          <div className="flex flex-col w-full space-y-1">
            <CustomLabel
              name="Need to add bill for Hotel"
              htmlFor="bill"
              textSizeClass="text-sm"
            />
            <InputField id="bill" value={order?.needToAddBill || ""} readOnly />
          </div>
        </div>

        <div className="flex flex-col w-full mt-6 space-y-1">
          <CustomLabel
            name="Payment Remark"
            htmlFor="paymentRemark"
            textSizeClass="text-sm"
          />
          <InputField
            id="paymentRemark"
            value={order?.paymentRemark || ""}
            readOnly
          />
        </div>

        <div className="flex flex-col w-full mt-3">
          <div className="flex my-4">
            <h1 className="flex text-base font-interBold w-60">
              Customer Details
            </h1>
            <div className="flex items-center w-full">
              <Separator className="w-full bg-[#5B5B5B] opacity-80" />
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            <div className="flex flex-col w-full space-y-1">
              <CustomLabel
                name="Contact Number"
                htmlFor="contactNo"
                textSizeClass="text-sm"
              />
              <InputField
                id="contactNo"
                value={order?.customer?.contactNo || ""}
                readOnly
              />
            </div>
            <div className="flex flex-col w-full space-y-1">
              <CustomLabel
                name="Title"
                htmlFor="title"
                textSizeClass="text-sm"
              />
              <InputField
                id="title"
                value={order?.customer?.title || ""}
                readOnly
              />
            </div>
            <div className="flex flex-col w-full space-y-1">
              <CustomLabel
                name="First Name"
                htmlFor="firstName"
                textSizeClass="text-sm"
              />
              <InputField
                id="firstName"
                value={order?.customer?.firstName || ""}
                readOnly
              />
            </div>
            <div className="flex flex-col w-full space-y-1">
              <CustomLabel
                name="Last Name"
                htmlFor="lastName"
                textSizeClass="text-sm"
              />
              <InputField
                id="lastName"
                value={order?.customer?.lastName || ""}
                readOnly
              />
            </div>
            <div className="flex flex-col w-full space-y-1">
              <CustomLabel
                name="Email"
                htmlFor="email"
                textSizeClass="text-sm"
              />
              <InputField
                id="email"
                value={order?.customer?.email || ""}
                readOnly
              />
            </div>
            <div className="flex flex-col w-full space-y-1">
              <CustomLabel
                name="On Person Discount"
                htmlFor="onPersonDiscount"
                textSizeClass="text-sm"
              />
              <InputField
                id="onPersonDiscount"
                value={order?.customer?.onPersonDiscount || ""}
                readOnly
              />
            </div>
            <div className="flex flex-col w-full space-y-1">
              <CustomLabel
                name="Coupon Code"
                htmlFor="couponCode"
                textSizeClass="text-sm"
              />
              <InputField
                id="couponCode"
                value={order?.customer?.couponCode || ""}
                readOnly
              />
            </div>
          </div>
        </div>

        <div className="flex mt-7">
          <h1 className="flex text-base font-interBold w-60">Menu Details</h1>
          <div className="flex items-center w-full">
            <Separator className="w-full bg-[#5B5B5B] opacity-80" />
          </div>
        </div>

        <div className="grid w-full grid-cols-3 gap-6 mt-5">
          <div className="flex justify-between w-full space-y-1">
            <CustomLabel name="Menu" htmlFor="menu" textSizeClass="text-sm" />
          </div>
          <div className="flex w-full space-y-1">
            <CustomLabel name="Price" htmlFor="price" textSizeClass="text-sm" />
          </div>
          <div className="flex w-full space-y-1">
            <CustomLabel
              name="Quantity"
              htmlFor="quantity"
              textSizeClass="text-sm"
            />
          </div>
        </div>
        <div className="flex flex-col mt-4">
          {orderDetails.length > 0 && (
            <div className="p-4 space-y-4 rounded-xl border border-[#C4C4C4]">
              <table className="w-full text-left">
                <tbody>
                  {orderDetails.map((order, index) => (
                    <tr key={index}>
                      <div className="flex w-full gap-6 ">
                        <div className="w-1/2 ml-10 ">
                          <td className="py-5 text-sm text-gray-600">
                            {order?.menuId?.foodName}
                          </td>
                        </div>
                        <div className="w-1/2 ">
                          <td className="py-5 text-sm text-gray-600">
                            ${order?.price}
                          </td>
                        </div>
                        <div className="w-1/2">
                          <td className="py-5 text-sm text-gray-600">
                            {order?.quantity}
                          </td>
                        </div>
                      </div>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="flex my-7">
          <h1 className="flex text-base font-interBold w-60">
            Additional Products
          </h1>
          <div className="flex items-center w-full">
            <Separator className="w-full bg-[#5B5B5B] opacity-80" />
          </div>
        </div>
        <div className="grid w-full grid-cols-4 gap-6 mt-5">
          <div className="flex justify-between w-full space-y-1">
            <CustomLabel
              name="Product"
              htmlFor="product"
              textSizeClass="text-sm"
            />
          </div>
          <div className="flex w-full space-y-1">
            <CustomLabel
              name="Remarks"
              htmlFor="remarks"
              textSizeClass="text-sm"
            />
          </div>
          <div className="flex w-full space-y-1">
            <CustomLabel name="Price" htmlFor="price" textSizeClass="text-sm" />
          </div>
          <div className="flex w-full space-y-1">
            <CustomLabel
              name="Bill No"
              htmlFor="billNo"
              textSizeClass="text-sm"
            />
          </div>
        </div>
        <div className="flex flex-col mt-4">
          {additionalProducts.length > 0 && (
            <div className="p-4 space-y-4 rounded-xl border border-[#C4C4C4]">
              <table className="w-full text-left">
                <tbody>
                  {additionalProducts.map((product, index) => (
                    <tr key={index}>
                      <div className="flex w-full gap-6">
                        <div className="w-1/2 ml-10">
                          <td className="py-5 text-sm text-gray-600">
                            {product.productName}
                          </td>
                        </div>
                        <div className="w-1/2">
                          <td className="py-5 text-sm text-gray-600">
                            {product.productRemark}
                          </td>
                        </div>
                        <div className="w-1/2">
                          <td className="py-5 text-sm text-gray-600">
                            ${product.productPrice}
                          </td>
                        </div>
                        <div className="w-1/2 ml-10">
                          <td className="py-5 text-sm text-gray-600">
                            {product.billNo}
                          </td>
                        </div>
                      </div>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="flex justify-between gap-20 p-3 mt-8 ml-auto border w-fit">
          <CustomLabel
            name="Total Amount"
            htmlFor="totalAmount"
            textSizeClass="text-sm"
          />
          <span className="text-sm">$ {calculateTotalAmount().toFixed(2)}</span>
        </div>

        <div className="flex w-full gap-10 mt-3">
          <div className="flex-1">
            <Label htmlFor="note">Note</Label>
            <div
              id="note"
              className="p-3 mt-3 text-sm text-gray-600 border rounded-lg min-h-44"
              dangerouslySetInnerHTML={{
                __html: order?.note || "No additional notes available",
              }}
            />
          </div>
        </div>

        <div className="flex justify-end gap-4 mt-10">
          <CustomButton
            name="back"
            color="[#111827]"
            type="reset"
            onClick={() => navigate(-1)}
          />
          <InvoiceButton
            modalContent={
              <Invoice
                invoiceRef={invoiceRef}
                setInvoiceFile={setInvoiceFile}
              />
            }
          />

          {/* <ConfirmDialog
            triggerButtonContent={
              <Button
                className="w-32 text-white"
                type="button"
                size="md"
                variant="secondary"
              >
                Complete
              </Button>
            }
            dialogTitle="Are you sure you want to complete this order?"
            onConfirm={handleComplete}
            confirmText="Yes"
            cancelText="No"
            triggerButtonProps={{
              variant: 'ghost',
              className: 'p-0 hover:bg-transparent',
              onClick: (e) => e.stopPropagation(),
            }}
          /> */}
        </div>
      </form>
    </div>
  );
};

export default OrderId;
