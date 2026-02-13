import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import api from "@/lib/axiosAuth";
import Breadcrumbs from "@/components/breadcrumbs";
import { Separator } from "@/components/ui/separator";
import CustomButton from "@/components/buttons/CustomButton";
import CustomLabel from "@/components/customComponents/CustomLabel";
import InputField from "@/components/customComponents/InputField";
import Dropdown from "@/components/Dropdown";
import { Button } from "@/components/ui/button";
import InvoiceButton from "@/components/reservations/InvoiceButton";
import { X } from "lucide-react";
// import { toast } from 'react-toastify';
// import { ConfirmDialog } from '@/components/DeleteBox';
import Invoice from "@/pages/Invoice/Invoice";
import IncrementDecrement from "@/components/reservations/IncrementDecrement";
import JoditEditor from "jodit-react";
import {
  EditOrderSchema,
  EditOrderFormValues,
} from "@/validations/order.validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { AdditionalProduct, MenuDetails, Reservation } from "@/types";
import PhoneNumberRounded from "@/components/customComponents/phoneNumberRounded";

const EditOrder = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState<boolean>(false);
  const [noteContent, setNoteContent] = useState<string>("");
  const invoiceRef = useRef<HTMLDivElement>(null);
  const [_, setInvoiceFile] = useState(null);
  const [order, setOrder] = useState<any>(null);
  const [orderDetails, setOrderDetails] = useState<any[]>([]);
  const [additionalProducts, setAdditionalProducts] = useState<any[]>([]);
  const [titles, setTitles] = useState<string[]>([]);
  const [orderType, setOrderType] = useState<string[]>([]);
  const [paymentStatus, setPaymentStatus] = useState<string[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<string[]>([]);
  const [orderStatus, setOrderStatus] = useState<string[]>([]);
  const [location, setLocation] = useState<string[]>([]);
  const [coupons, setCoupons] = useState<string[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<string>("");
  const [locationChanged, setLocationChanged] = useState(false);
  const [menuItems, setMenuItems] = useState<
    { value: string; label: string }[]
  >([]);
  const [branches, setBranches] = useState<any[]>([]);
  const [__, setSelectedBranch] = useState<string>("");
  const [additionalProduct, setAdditionalProduct] = useState<
    AdditionalProduct[]
  >([]);
  const [, setContactError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    // control,
    reset,
    setValue,
    watch,
  } = useForm<EditOrderFormValues>({
    resolver: zodResolver(EditOrderSchema),
    defaultValues: {},
  });

  // Fetch the order data and update the form
  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const response = await api.get(`/confirmOrders/${id}`);
        const data = response.data.data;

        setOrder(data); // Set order state

        setOrderDetails(data.menuDetails || []);

        setAdditionalProducts(data.productDetails || []);

        // Use reset to update form fields with fetched data
        reset({
          branchId: data.branchId?.branchName || "",
          orderId: data.orderId || "",
          orderType: data.orderType || "",
          assigner: data.assigner || "",
          paymentStatus: data.paymentStatus || "",
          orderStatus: data.orderStatus || "",
          paymentMethod: data.paymentMethod || "",
          location: data.location || "",
          paymentRemark: data.paymentRemark || "",
          needToAddBill: data.needToAddBill || "",
          roomNo: data.roomNo || "",
          tableNo: data.tableNo || "",
          customer: {
            contactNo: data.customer?.contactNo || "",
            title: data.customer?.title || "",
            firstName: data.customer?.firstName || "",
            lastName: data.customer?.lastName || "",
            email: data.customer?.email || "",
            onPersonDiscount: data.customer?.onPersonDiscount || "",
          },
          menuId: data.menuDetails?.[0]?.menuId?._id || "",
          price: "",
          quantity: "",
          productName: "",
          productRemark: "",
          productPrice: "",
          billNo: "",
          note: data.note || "",
          arrivalTime: data.arrivalTime || "",
          address: data.address || "",
          departureTime: data.departureTime || "",
        });
      } catch (error) {
        console.error("Error fetching order:", error);
        // toast.error('Failed to fetch order details.');
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id, reset]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [
          customerConstantsResponse,
          orderConstantsResponse,
          couponsResponse,
          menuItemsResponse,
        ] = await Promise.all([
          api.get("/customer-constants"),
          api.get("/order-constants"),
          api.get("/coupons"),
          api.get("/tenant-menus"),
        ]);
        // Process customer constants
        const titles = customerConstantsResponse.data?.data?.titles
          ? (Object.values(
              customerConstantsResponse.data.data.titles
            ) as string[])
          : [];
        setTitles(titles);

        // Process order constants
        const orderType = orderConstantsResponse.data?.data?.orderType
          ? Object.keys(orderConstantsResponse.data.data.orderType).map(
              (key) => orderConstantsResponse.data.data.orderType[key]
            )
          : [];

        const paymentStatus = orderConstantsResponse.data?.data?.paymentStatus
          ? Object.keys(orderConstantsResponse.data.data.paymentStatus).map(
              (key) => orderConstantsResponse.data.data.paymentStatus[key]
            )
          : [];

        const orderStatus = orderConstantsResponse.data?.data?.orderStatus
          ? Object.keys(orderConstantsResponse.data.data.orderStatus).map(
              (key) => orderConstantsResponse.data.data.orderStatus[key]
            )
          : [];

        const paymentMethod = orderConstantsResponse.data?.data
          ?.paymentMethodsOrders
          ? Object.keys(
              orderConstantsResponse.data.data.paymentMethodsOrders
            ).map(
              (key) =>
                orderConstantsResponse.data.data.paymentMethodsOrders[key]
            )
          : [];

        const location = orderConstantsResponse.data?.data?.locationType
          ? Object.keys(orderConstantsResponse.data.data.locationType).map(
              (key) => orderConstantsResponse.data.data.locationType[key]
            )
          : [];

        setOrderType(orderType);
        setPaymentStatus(paymentStatus);
        setOrderStatus(orderStatus);
        setLocation(location);
        setPaymentMethod(paymentMethod);
        setNoteContent(order?.note || ""); // Initialize noteContent

        // Process coupons constants
        const coupons = couponsResponse.data?.data?.coupons
          ? couponsResponse.data.data.coupons
              .filter((coupon: any) => coupon.status === "active")
              .map((coupon: any) => ({
                label: coupon.couponName,
                value: coupon._id,
              }))
          : [];
        setCoupons(coupons);

        // Menu items
        const menuItems = Array.isArray(menuItemsResponse.data?.data?.data)
          ? menuItemsResponse.data.data.data.map(
              (item: { _id: any; foodName: any }) => ({
                value: item._id,
                label: item.foodName,
              })
            )
          : [];
        setMenuItems(menuItems);
      } catch (error) {
        console.error("Error fetching constants:", error);
      }
    };

    fetchData();
  }, []);

  const assigner = ["Rider", "Waiter"];
  const needToAddBill = ["Yes", "No"];

  useEffect(() => {
    const storedBranches = sessionStorage.getItem("branches");
    if (storedBranches) {
      const parsedBranches = JSON.parse(storedBranches);
      setBranches(parsedBranches);
      console.log("Branches from sessionStorage:", parsedBranches);
    }
  }, []);
  const handleLocationChange = (value: string) => {
    setSelectedLocation(value);
    setValue('location', value, { shouldValidate: true });
    setLocationChanged(true);
  };

  const handleBranchChange = (branchId: string) => {
    setSelectedBranch(branchId);
    setValue("branchId", branchId, { shouldValidate: true });
  };

  const currentLocation = locationChanged ? selectedLocation : order?.location;

  const onSubmit = async (values: EditOrderFormValues) => {
    setLoading(true);

    try {
      const payload = {
        ...values,
        branchId: order.branchId?._id,
        note: noteContent,
        customer: order.customer._id || values.customer?._id,
        productDetails: additionalProducts,
        menuDetails: orderDetails.map((menu) => ({
          menuId:
            typeof menu.menuId === "object" ? menu.menuId._id : menu.menuId,
          price: menu.price,
          quantity: Number(menu.quantity),
        })),
      };

      console.log("🚀 Submitting Payload:", payload);

      await api.patch(`/confirmOrders/${id}`, payload);

      // toast.success('Order updated successfully.');
      navigate("/orders-management");
    } catch (error) {
      // toast.error('Error updating order.');
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  // const handleComplete = async () => {
  //   try {
  //     const formData = new FormData();
  //     formData.append('id', order._id); // Append order ID
  //     if (invoiceFile) {
  //       formData.append('invoice', invoiceFile); // Append the invoice file
  //     }

  //     const { data } = await api.post(`/reservations/complete`, formData, {
  //       headers: {
  //         'Content-Type': 'multipart/form-data',
  //       },
  //     });

  //     toast.success(data.data.message);
  //   } catch (error: any) {
  //     if (error.response?.data?.message) {
  //       toast.error(error.response.data.message);
  //       console.error(error.response.data.message);
  //     } else {
  //       console.error('An error occurred while completing the order.');
  //     }
  //   }
  // };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { id, value } = e.target;

    setOrder((prevOrder: Reservation) => {
      if (!prevOrder) return prevOrder; // Ensure prevOrder is not null

      // Handle nested fields (e.g., customer.contactNo)
      if (id.includes(".")) {
        const [parent, child] = id.split(".");

        return {
          ...prevOrder,
          [parent]: {
            ...(prevOrder as any)[parent],
            [child]: value,
          },
        } as Reservation; // Ensure the return type matches Reservation
      } else {
        // Handle flat fields
        return {
          ...prevOrder,
          [id]: value,
        } as Reservation;
      }
    });
  };

  const calculateTotalAmount = () => {
    const orderTotal = orderDetails.reduce((total, order) => {
      return (
        total + parseFloat(order.price || 0) * parseFloat(order.quantity || 1)
      );
    }, 0);

    const additionalProductTotal = additionalProducts.reduce(
      (total, product) => {
        return total + parseFloat(product.price || 0);
      },
      0
    );

    return orderTotal + additionalProductTotal;
  };

  const addProductToList = () => {
    const productName = watch(`productName`) as string;
    const productRemark = watch("productRemark") as string;
    const productPrice = watch("productPrice") as string;
    const billNo = watch("billNo") as string;

    // Check if all required fields are entered
    if (!productName || !productRemark || !productPrice || !billNo) {
      // toast.error('All fields (Menu, Price, Quantity) are required.');
      return;
    }

    const newProduct: AdditionalProduct = {
      productName,
      productRemark,
      productPrice,
      billNo,
    };
    setAdditionalProducts((prevProducts) => [...prevProducts, newProduct]);

    // toast.success('Product added successfully.');
  };

  const handleRemoveProduct = (index: number) => {
    const updatedProducts = additionalProduct.filter((_, i) => i !== index);
    setAdditionalProduct(updatedProducts);
  };

  const addMenuDetails = () => {
    const menuId = watch("menuId") as string;
    const price = watch("price") as string;
    const quantity = watch("quantity") as string;

    if (!menuId || !price || !quantity) {
      // toast.error('All fields (Menu, Price, Quantity) are required.');
      return;
    }

    const newMenuDetail: MenuDetails = {
      menuId,
      price,
      quantity,
    };
    setOrderDetails((prevDetails) => [...prevDetails, newMenuDetail]);
    // toast.success('Menu item added successfully.');
  };

  const handleRemoveMenuDetails = (index: number) => {
    setOrderDetails((prevDetails) => prevDetails.filter((_, i) => i !== index));
  };

  const handlePhoneNumberChange = (value: string) => {
    // Update the 'customer.contactNo' field in the form state
    setValue("customer.contactNo", `+${value}`);

    // Reset error if needed
    setContactError(null);
  };

  console.log("Current noteContent:", order?.note);

  return (
    <div className="flex flex-col space-y-4 xl:px-10 md:px-5">
      <Breadcrumbs
        items={[
          { label: "Order Management", href: "/orders-management" },
          { label: "Confirmed", href: "/orders-management" },
          {
            label: "Edit",
            href: "/orders-management/add-new",
            isCurrent: true,
          },
        ]}
      />
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Order Details Section */}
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
            <Dropdown
              id="branch"
              options={branches.map((b) => ({ value: b._id, label: b.name }))}
              value={order?.branchId?._id || ""}
              onChange={handleBranchChange}
              placeholder="Select Branch"
            />
          </div>
          <div className="flex flex-col w-full space-y-1">
            <CustomLabel
              name="Order ID"
              htmlFor="orderId"
              textSizeClass="text-sm"
            />
            <InputField
              id="orderId"
              type="text"
              value={order?.orderId || ""}
              readOnly
            />
            {errors.orderId && (
              <p className="text-sm text-red-500">{errors.orderId.message}</p>
            )}
          </div>

          <div className="flex flex-col w-full space-y-1">
            <CustomLabel
              name="Order Type"
              htmlFor="orderType"
              textSizeClass="text-sm"
            />
            <Dropdown
              id="orderType"
              options={orderType}
              register={register}
              value={order?.orderType || ""}
            />
            {errors.orderType && (
              <p className="text-sm text-red-500">{errors.orderType.message}</p>
            )}
          </div>

          <div className="flex flex-col w-full space-y-1">
            <CustomLabel
              name="Assigner"
              htmlFor="assigner"
              textSizeClass="text-sm"
            />
            <Dropdown
              id="assigner"
              options={assigner}
              register={register}
              value={order?.assigner || ""}
            />
            {errors.assigner && (
              <p className="text-sm text-red-500">{errors.assigner.message}</p>
            )}
          </div>

          <div className="flex flex-col w-full space-y-1">
            <CustomLabel
              name="Payment Status"
              htmlFor="paymentStatus"
              textSizeClass="text-sm"
            />
            <Dropdown
              id="paymentStatus"
              options={paymentStatus}
              register={register}
              value={order?.paymentStatus || ""}
            />
            {errors.paymentStatus && (
              <p className="text-sm text-red-500">
                {errors.paymentStatus.message}
              </p>
            )}
          </div>

          <div className="flex flex-col w-full space-y-1">
            <CustomLabel
              name="Payment Method"
              htmlFor="paymentMethod"
              textSizeClass="text-sm"
            />
            <Dropdown
              id="paymentMethod"
              options={paymentMethod}
              register={register}
              value={order?.paymentMethod || ""}
            />
            {errors.paymentMethod && (
              <p className="text-sm text-red-500">
                {errors.paymentMethod.message}
              </p>
            )}
          </div>

          <div className="flex flex-col w-full space-y-1">
            <CustomLabel
              name="Order Status"
              htmlFor="orderStatus"
              textSizeClass="text-sm"
            />
            <Dropdown
              id="orderStatus"
              options={orderStatus}
              register={register}
              placeholder="Select Order Status"
              value={order?.orderStatus || ""}
            />
            {errors.orderStatus && (
              <p className="text-sm text-red-500">
                {errors.orderStatus.message}
              </p>
            )}
          </div>

          <div className="flex flex-col w-full space-y-1">
            <CustomLabel
              name="Location"
              htmlFor="location"
              textSizeClass="text-sm"
            />
            <Dropdown
              id="location"
              options={location}
              value={order?.location || selectedLocation || ''}
              onChange={handleLocationChange}
              placeholder="Select Location"
              disabled={true}
            />
            {errors.location && (
              <p className="text-sm text-red-500">{errors.location.message}</p>
            )}
          </div>

          {/* If selected hotel */}
          {currentLocation === "In Hotel" && (
            <div className="flex flex-col space-y-1">
              <CustomLabel
                name="Room No"
                htmlFor="roomNo"
                textSizeClass="text-sm"
              />
              <InputField
                id="roomNo"
                type="text"
                value={order?.roomNo || ''}
                placeholder="Enter Room Number"
                register={register}
              />
              {errors.roomNo && (
                <p className="text-sm text-red-500">{errors.roomNo.message}</p>
              )}
            </div>
          )}

          {/* If selected restaurant */}
          {currentLocation === "In Restaurant" && (
            <>
              <div className="flex flex-col space-y-1">
                <CustomLabel
                  name="Table No"
                  htmlFor="tableNo"
                  textSizeClass="text-sm"
                />
                <InputField
                  id="tableNo"
                  type="text"
                  value={order?.tableNo || ''}
                  placeholder="Select Table"
                  register={register}
                  readOnly
                />
                {errors.tableNo && (
                  <p className="text-sm text-red-500">
                    {errors.tableNo.message}
                  </p>
                )}
              </div>
              <div className="flex flex-col space-y-1">
                <CustomLabel
                  name="Arrival Time"
                  htmlFor="arrivalTime"
                  textSizeClass="text-sm"
                />
                 <InputField
                  id="arrivalTime"
                  type="time"
                  register={register}
                  value={order?.arrivalTime || ''}
                />
                {errors.arrivalTime && (
                  <p className="text-sm text-red-500">
                    {errors.arrivalTime.message}
                  </p>
                )}
              </div>
            </>
          )}

          {/* If selected delivery */}
          {currentLocation === "Delivery Address" && (
            <>
              <div className="flex flex-col space-y-1">
                <CustomLabel
                  name="Address"
                  htmlFor="address"
                  textSizeClass="text-sm"
                />
                <InputField
                  id="address"
                  type="text"
                  placeholder="Enter Delivery Address"
                  register={register}
                />
                {errors.address && (
                  <p className="text-sm text-red-500">
                    {errors.address.message}
                  </p>
                )}
              </div>
              <div className="flex flex-col space-y-1">
                <CustomLabel
                  name="Departure Time"
                  htmlFor="departureTime"
                  textSizeClass="text-sm"
                />
                <InputField
                  id="departureTime"
                  type="time"
                  register={register}
                />
                {errors.departureTime && (
                  <p className="text-sm text-red-500">
                    {errors.departureTime.message}
                  </p>
                )}
              </div>
            </>
          )}

          <div className="flex flex-col w-full space-y-1">
            <CustomLabel
              name="Need to add bill for Hotel"
              htmlFor="bill"
              textSizeClass="text-sm"
            />
            <Dropdown
              id="needToAddBill"
              options={needToAddBill}
              register={register}
              value={order?.needToAddBill || ""}
              onChange={(value: string) => {
                setValue("needToAddBill", value, { shouldValidate: true });
              }}
              placeholder="Select Yes/No"
            />
            {errors.needToAddBill && (
              <p className="text-sm text-red-500">
                {errors.needToAddBill.message}
              </p>
            )}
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
            type="text"
            value={order?.paymentRemark || ""}
            register={register}
            onChange={handleInputChange}
          />
          {errors.paymentRemark && (
            <p className="text-sm text-red-500">
              {errors.paymentRemark.message}
            </p>
          )}
        </div>

        {/* Customer Details Section */}
        <div className="flex my-6">
          <h1 className="flex text-base font-interBold w-60">
            Customer Details
          </h1>
          <div className="flex items-center w-full">
            <Separator className="w-full bg-[#5B5B5B] opacity-80" />
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          <div className="flex flex-col w-full space-y-1">
            {/* <CustomLabel
              name="Contact Number"
              htmlFor="contactNo"
              textSizeClass="text-sm"
            />
            <InputField
              id="customer.contactNo"
              type="text"
              value={order?.customer?.contactNo || ""}
              register={register}
              onChange={handleInputChange}
            /> */}

<PhoneNumberRounded
                id="customer.contactNo"
                label="Contact Number"
                value={order?.customer?.contactNo || ""}
                onChange={handlePhoneNumberChange}
                placeholder="Enter your Contact Number"
              />
            {errors.customer?.contactNo && (
              <p className="text-sm text-red-500">
                {errors.customer.contactNo.message}
              </p>
            )}
          </div>

          <div className="flex flex-col w-full space-y-1">
            <CustomLabel name="Title" htmlFor="title" textSizeClass="text-sm" />
            <Dropdown
              id="customer.title"
              options={titles}
              register={register}
              value={order?.customer?.title || ""}
            />
            {errors.customer?.title && (
              <p className="text-sm text-red-500">
                {errors.customer.title.message}
              </p>
            )}
          </div>

          <div className="flex flex-col w-full space-y-1">
            <CustomLabel
              name="First Name"
              htmlFor="firstName"
              textSizeClass="text-sm"
            />
            <InputField
              id="customer.firstName"
              type="text"
              value={order?.customer?.firstName || ""}
              register={register}
              onChange={handleInputChange}
            />
            {errors.customer?.firstName && (
              <p className="text-sm text-red-500">
                {errors.customer.firstName.message}
              </p>
            )}
          </div>

          <div className="flex flex-col w-full space-y-1">
            <CustomLabel
              name="Last Name"
              htmlFor="lastName"
              textSizeClass="text-sm"
            />
            <InputField
              id="customer.lastName"
              type="text"
              value={order?.customer?.lastName || ""}
              register={register}
              onChange={handleInputChange}
            />
            {errors.customer?.lastName && (
              <p className="text-sm text-red-500">
                {errors.customer.lastName.message}
              </p>
            )}
          </div>

          <div className="flex flex-col w-full space-y-1">
            <CustomLabel name="Email" htmlFor="email" textSizeClass="text-sm" />
            <InputField
              id="customer.email"
              type="text"
              value={order?.customer?.email || ""}
              register={register}
              onChange={handleInputChange}
            />
            {errors.customer?.email && (
              <p className="text-sm text-red-500">
                {errors.customer.email.message}
              </p>
            )}
          </div>

          <div className="flex flex-col w-full space-y-1">
            <CustomLabel
              name="On Person Discount"
              htmlFor="onPersonDiscount"
              textSizeClass="text-sm"
            />
            <InputField
              id="customer.onPersonDiscount"
              type="text"
              value={order?.customer?.onPersonDiscount || ""}
              register={register}
              onChange={handleInputChange}
            />
            {errors.customer?.onPersonDiscount && (
              <p className="text-sm text-red-500">
                {errors.customer.onPersonDiscount.message}
              </p>
            )}
          </div>

          <div className="flex flex-col w-full space-y-1">
            <CustomLabel
              name="Coupon Code"
              htmlFor="couponCode"
              textSizeClass="text-sm"
            />
            <Dropdown
              id="couponCode"
              options={coupons}
              register={register}
              value={order?.customer?.couponCode || ""}
            />
          </div>
        </div>

        {/* Menu Details Section */}
        <div className="flex my-6">
          <h1 className="flex text-base font-interBold w-60">Menu Details</h1>
          <div className="flex items-center w-full">
            <Separator className="w-full bg-[#5B5B5B] opacity-80" />
          </div>
        </div>
        <div className="flex flex-col w-full space-y-4">
          <div className="flex gap-6">
            <div className="flex flex-1">
              <div className="flex flex-col w-full space-y-1">
                <CustomLabel
                  name="Menu"
                  htmlFor="menuId"
                  textSizeClass="text-sm"
                />
                <Dropdown
                  id="menuId"
                  options={menuItems}
                  register={register}
                  placeholder="Select Menu Item "
                />
              </div>
            </div>
            <div className="flex flex-1 gap-6">
              <div className="flex flex-col w-2/5 space-y-1">
                <CustomLabel
                  name="Price"
                  htmlFor="price"
                  textSizeClass="text-sm"
                />
                <InputField
                  id="price"
                  placeholder="Enter Price"
                  register={register}
                  className="h-[50px]"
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
                  // onChange={(value) => setValue('quantity', value)}
                />
              </div>

              <div className="flex flex-col justify-end">
                <Button
                  type="button"
                  className="bg-transparent border 2xl:w-[100px] rounded-xl text-placeholderColor border-customRed hover:bg-customPink"
                  onClick={addMenuDetails}
                >
                  Add Item
                </Button>
              </div>
            </div>
          </div>

          {orderDetails.length > 0 && (
            <div className="p-4 space-y-4 rounded-xl border border-[#C4C4C4]">
              <table className="w-full text-left">
                <tbody>
                  {orderDetails.map((order, index) => {
                    // Find the menu item from menuItems using the menuId
                    const menuItem = menuItems.find(
                      (item) => item.value === order.menuId
                    );

                    return (
                      <tr key={index}>
                        <div className="flex w-full gap-6">
                          <div className="w-1/2 ml-10">
                            <td className="py-5 ml-20 text-sm text-gray-600">
                              {menuItem?.label ||
                                order.menuId.foodName ||
                                "N/A"}
                            </td>
                          </div>
                          <div className="flex w-1/2 gap-14 xl:gap-28">
                            <div className="w-1/3 ml-10">
                              <td className="py-5 ml-10 text-sm text-gray-600">
                                ${order.price}
                              </td>
                            </div>
                            <div className="w-1/3">
                              <td className="py-5 ml-10 text-sm text-gray-600">
                                {order.quantity}
                              </td>
                            </div>
                          </div>
                          <div className="mr-4">
                            <td className="py-2 text-sm text-gray-600">
                              <Button
                                type="button"
                                onClick={() => handleRemoveMenuDetails(index)}
                                className="flex text-gray-600 bg-transparent hover:bg-transparent hover:opacity-75"
                              >
                                <X className="w-4 h-4" />
                              </Button>
                            </td>
                          </div>
                        </div>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
        {/* Additional Products Section */}
        <div className="flex my-6">
          <h1 className="flex text-base font-interBold w-60">
            Additional Products
          </h1>
          <div className="flex items-center w-full">
            <Separator className="w-full bg-[#5B5B5B] opacity-80" />
          </div>
        </div>

        <div className="flex flex-col w-full space-y-4">
          <div className="flex gap-6">
            <div className="flex flex-col w-2/5 space-y-1">
              <CustomLabel
                name="Product"
                htmlFor="productName"
                textSizeClass="text-sm"
              />
              <InputField
                id="productName"
                placeholder="Enter Product Name"
                register={register}
              />
            </div>

            <div className="flex flex-col w-1/5 space-y-1">
              <CustomLabel
                name="Remarks"
                htmlFor="productRemark"
                textSizeClass="text-sm"
              />
              <InputField
                id="productRemark"
                placeholder="Enter Remarks"
                register={register}
              />
            </div>

            <div className="flex flex-col w-1/5 space-y-1">
              <CustomLabel
                name="Price"
                htmlFor="productPrice"
                textSizeClass="text-sm"
              />
              <InputField
                id="productPrice"
                placeholder="Enter Price"
                register={register}
              />
            </div>

            <div className="flex flex-col w-1/5 space-y-1">
              <CustomLabel
                name="Bill No"
                htmlFor="billNo"
                textSizeClass="text-sm"
              />
              <InputField
                id="billNo"
                placeholder="Enter Bill No"
                register={register}
              />
            </div>

            <div className="flex flex-col justify-end">
              <Button
                type="button"
                className="bg-transparent border rounded-xl text-placeholderColor border-customRed hover:bg-customPink"
                onClick={addProductToList}
              >
                Add Product
              </Button>
            </div>
          </div>

          {/* Display Added Products */}
          <div className="flex flex-col mt-4">
            {additionalProducts.length > 0 && (
              <div className="p-4 space-y-4 rounded-xl border border-[#C4C4C4]">
                <table className="w-full text-left">
                  <tbody>
                    {additionalProducts.map((product, index) => (
                      <tr key={index}>
                        <div className="flex w-full gap-6">
                          <div className="w-2/5 ml-10 ">
                            <td className="py-5 ml-10 text-sm text-gray-600">
                              {product.productName}
                            </td>
                          </div>
                          <div className="flex w-1/2 gap-14 xl:gap-28">
                            <div className="w-1/5">
                              <td className="py-5 ml-10 text-sm text-gray-600">
                                {product.productRemark}
                              </td>
                            </div>
                            <div className="w-1/5 ml-20">
                              <td className="py-5 ml-10 text-sm text-gray-600">
                                ${product.productPrice}
                              </td>
                            </div>
                            <div className="w-1/5 ml-40">
                              <td className="py-5 text-sm text-gray-600">
                                {product.billNo}
                              </td>
                            </div>
                            <div className="ml-[125px]">
                              <td className="py-2 ml-10 text-sm text-gray-600">
                                <Button
                                  type="button"
                                  onClick={() => handleRemoveProduct(index)}
                                  className="flex text-gray-600 bg-transparent hover:bg-transparent hover:opacity-75"
                                >
                                  <X className="w-4 h-4" />
                                </Button>
                              </td>
                            </div>
                          </div>
                        </div>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Total Amount Section */}
        <div className="flex justify-between gap-20 p-3 mt-8 ml-auto border w-fit">
          <CustomLabel
            name="Total Amount"
            htmlFor="totalAmount"
            textSizeClass="text-sm"
          />
          <span className="text-sm">${calculateTotalAmount().toFixed(2)}</span>
        </div>

        {/* Note Section */}
        <div className="flex w-full gap-10 mt-5">
          <div className="flex-1 space-y-1">
            <CustomLabel name="Note" htmlFor="note" textSizeClass="text-sm" />
            <JoditEditor
              value={order?.note} // Bind the state to the editor
              onBlur={(content) => setNoteContent(content)} // Update state on blur
              onChange={(content) => setNoteContent(content)} // Update state on change
            />
          </div>
        </div>

        <div className="flex justify-end gap-4 mt-10">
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
          <CustomButton
            name="back"
            color="[#111827]"
            type="reset"
            onClick={() => navigate(-1)}
          />
          <CustomButton
            name="Save"
            color="[#C3375F]"
            type="submit"
            disabled={loading}
          />
        </div>
      </form>
    </div>
  );
};

export default EditOrder;
