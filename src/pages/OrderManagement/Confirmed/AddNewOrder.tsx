// import { useEffect, useRef, useState } from 'react';
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Breadcrumbs from "@/components/breadcrumbs";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import CustomButton from "@/components/buttons/CustomButton";
import CustomLabel from "@/components/customComponents/CustomLabel";
import InputField from "@/components/customComponents/InputField";
import Dropdown from "@/components/Dropdown";
import { X } from "lucide-react";
//import InvoiceButton from '@/components/reservations/InvoiceButton';
import IncrementDecrement from "@/components/reservations/IncrementDecrement";
import { useNavigate } from "react-router-dom";
import JoditEditor from "jodit-react";
import PreBillGenerateButton from "@/components/reservations/PreBillGenerateButton";
//import Invoice from '@/pages/Invoice/Invoice';
import api from "@/lib/axiosAuth";
import {
  AddOrderSchema,
  AddOrderFormValues,
} from "@/validations/order.validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { AdditionalProduct, MenuDetails } from "@/types";
import PhoneNumberRounded from "@/components/customComponents/phoneNumberRounded";
// import { toast } from 'react-toastify';

const AddNewOrder = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState<boolean>(false);
  // const [orderDetails, _] = useState<any[]>([]);
  //const [additionalProducts, ___] = useState<any[]>([]);
  const [subTotal, setSubTotal] = useState("");
  const [noteContent, setNoteContent] = useState<string>("");
  //const invoiceRef = useRef<HTMLDivElement>(null);
  //const [__, setInvoiceFile] = useState(null);
  const [selectedBranch, setSelectedBranch] = useState<string>("");
  const [branches, setBranches] = useState<any[]>([]);
  const [titles, setTitles] = useState<string[]>([]);
  const [orderType, setOrderType] = useState<string[]>([]);
  const [paymentStatus, setPaymentStatus] = useState<string[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<string[]>([]);
  const [orderStatus, setOrderStatus] = useState<string[]>([]);
  const [location, setLocation] = useState<string[]>([]);
  const [coupons, setCoupons] = useState<string[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<string>("");
  const [menuItems, setMenuItems] = useState<
    { value: string; label: string; price: string }[]
  >([]);
  const [additionalProduct, setAdditionalProduct] = useState<
    AdditionalProduct[]
  >([]);
  const [menuDetails, setMenuDetails] = useState<MenuDetails[]>([]);
  const [nextOrderId, setNextOrderId] = useState<string | undefined>(
    () => localStorage.getItem("orderId") || undefined // Retrieve from localStorage if exists
  );
  const [, setContactError] = useState<string | null>(null);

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
              (item: { _id: any; foodName: any; price: any }) => ({
                value: item._id,
                label: item.foodName,
                price: item.price,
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

  useEffect(() => {
    const fetchNextOrderId = async () => {
      try {
        const response = await api.get("/confirmOrders-next-id");
        console.log("🚀 ~ fetchNextOrderId ~ response:", response);
        const nextId = response.data.nextOrderId;

        setNextOrderId(nextId);
        localStorage.setItem("orderId", nextId);
      } catch (error) {
        console.error("Error fetching next order ID:", error);
      }
    };

    fetchNextOrderId();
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

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<AddOrderFormValues>({
    resolver: zodResolver(AddOrderSchema),
    defaultValues: {
      branchId: "",
      orderId: nextOrderId || "",
      orderType: "",
      assigner: "",
      paymentStatus: "",
      orderStatus: "Pending",
      paymentMethod: "",
      location: "",
      paymentRemark: "",
      needToAddBill: "",
      roomNo: "",
      tableNo: "",
      customer: {
        contactNo: "",
        title: "",
        firstName: "",
        lastName: "",
        email: "",
        onPersonDiscount: "",
        couponCode: "",
      },
      // menuDetails: [],
      menuId: "",
      price: "",
      quantity: "",
      // additionalProducts: [],
      productName: "",
      productRemark: "",
      productPrice: "",
      billNo: "",
      note: "",
      arrivalTime: "",
      address: "",
      departureTime: "",
    },
  });

  const handleLocationChange = (value: string) => {
    setSelectedLocation(value);
    setValue("location", value, { shouldValidate: true });
  };

  const handleBranchChange = (branchId: string) => {
    setSelectedBranch(branchId);
    setValue("branchId", branchId, { shouldValidate: true });
  };

  const onSubmit = async (values: AddOrderFormValues) => {
    setLoading(true);
    try {
      const payload = {
        ...values,
        menuDetails,
        productDetails: additionalProduct,
        note: noteContent,
      };

      // const payload = {
      //   ...values,
      //   menuDetails:
      //     values.menuDetails &&
      //     values.menuDetails.map((menu) => ({
      //       menuId: menu.menu,
      //       price: menu.price,
      //       quantity: menu.quantity,
      //     })),
      //   productDetails:
      //     values.additionalProducts &&
      //     values.additionalProducts.map((product) => ({
      //       productName: product.product,
      //       productRemark: product.remarks,
      //       productPrice: product.price,
      //       billNo: product.billNo,
      //     })),
      //   note: noteContent,
      // };
      const response = await api.post("/confirmOrder", payload);
      console.log("Order Created:", response.data);

      if (response.data.success) {
        alert("Order created successfully!");
        navigate("/orders-management");
      }
    } catch (error) {
      console.error("Error creating order:", error);
      alert("Failed to create order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const calculateTotalAmount = () => {
    const orderTotal = menuDetails.reduce((total, order) => {
      return (
        total +
        parseFloat(order.price || "0") * parseFloat(order.quantity || "1")
      );
    }, 0);

    const additionalProductTotal = additionalProduct.reduce(
      (total, product) => {
        return total + parseFloat(product.productPrice || "0");
      },
      0
    );

    return orderTotal + additionalProductTotal;
  };

  useEffect(() => {
    const newTotal = calculateTotalAmount();
    setSubTotal(newTotal.toString());
  }, [additionalProduct, menuDetails]);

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
    setAdditionalProduct((prevDetails) => [...prevDetails, newProduct]);
  };

  const handleRemoveProduct = (index: number) => {
    const updatedProducts = additionalProduct.filter((_, i) => i !== index);
    setAdditionalProduct(updatedProducts);
  };

  const addMenuDetails = () => {
    const menuId = watch("menuId") as string;
    const price = watch("price") as string;
    const quantity = watch("quantity") as string;

    // Check if all required fields are entered
    if (!menuId || !price || !quantity) {
      // toast.error('All fields (Menu, Price, Quantity) are required.');
      return;
    }

    const newMenuDetail: MenuDetails = {
      menuId,
      price,
      quantity,
    };
    console.log("🚀 ~ addMenuDetails ~ newMenuDetail:", newMenuDetail);
    setMenuDetails((prevDetails) => [...prevDetails, newMenuDetail]);
  };

  const handleRemoveMenuDetails = (index: number) => {
    const updatedMenuItems = menuDetails.filter((_, i) => i !== index);
    setMenuDetails(updatedMenuItems);
  };

  const handleMenuItemChange = (menuId: string) => {
    // Find the selected menu item
    const selectedItem = menuItems.find((item) => item.value === menuId);
    if (selectedItem) {
      // Set the menu ID and price in the form
      setValue("menuId", selectedItem.value, { shouldValidate: true });
      setValue("price", selectedItem.price, { shouldValidate: true });
    }
  };

  const handlePhoneNumberChange = (value: string) => {
    // Update the 'customer.contactNo' field in the form state
    setValue("customer.contactNo", `+${value}`);

    // Reset error if needed
    setContactError(null);
  };

  return (
    <div className="flex flex-col space-y-4 md:px-3">
      <Breadcrumbs
        items={[
          { label: "Order Management", href: "/orders-management" },
          { label: "Confirmed", href: "/orders-management" },
          { label: "Add", href: "/orders-management/add-new", isCurrent: true },
        ]}
      />

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex my-4 ">
          <h1 className="flex text-base font-interBold w-60">Order Details</h1>
          <div className="flex items-center w-full">
            <Separator className="w-full bg-[#5B5B5B] opacity-80" />
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          <div className="flex flex-col space-y-1">
            <CustomLabel
              name="Branch"
              htmlFor="branch"
              textSizeClass="text-sm"
            />
            <Dropdown
              id="branch"
              options={branches.map((b) => ({ value: b._id, label: b.name }))}
              value={selectedBranch}
              onChange={handleBranchChange}
              placeholder="Select Branch"
            />
            {errors.branchId && (
              <p className="text-sm text-red-500">{errors.branchId.message}</p>
            )}
          </div>
          <div className="flex flex-col space-y-1">
            <CustomLabel
              name="Order ID"
              htmlFor="orderId"
              textSizeClass="text-sm"
            />
            {/* <InputField
              id="orderId"
              type="text"
              placeholder="Enter Order ID"
              register={register}
            /> */}
            <InputField
              id="orderId"
              type="text"
              placeholder="Order ID"
              register={register}
              value={nextOrderId || ""}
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
              placeholder="Select your Order Type"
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
              placeholder="Select Assigner"
            />
            {errors.assigner && (
              <p className="text-sm text-red-500">{errors.assigner.message}</p>
            )}
          </div>

          <div className="flex flex-col space-y-1">
            <CustomLabel
              name="Payment Method"
              htmlFor="paymentMethod"
              textSizeClass="text-sm"
            />
            <Dropdown
              id="paymentMethod"
              options={paymentMethod}
              register={register}
              placeholder="Select Payment Method"
            />
            {errors.paymentMethod && (
              <p className="text-sm text-red-500">
                {errors.paymentMethod.message}
              </p>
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
              placeholder="Select Payment Status"
            />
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
              value="Pending"
              placeholder="Select Order Status"
              disabled
            />
          </div>

          <div className="flex flex-col space-y-1">
            <CustomLabel
              name="Location"
              htmlFor="location"
              textSizeClass="text-sm"
            />
            <Dropdown
              id="location"
              options={location}
              value={selectedLocation}
              onChange={handleLocationChange}
              placeholder="Select Location"
            />
            {errors.location && (
              <p className="text-sm text-red-500">{errors.location.message}</p>
            )}
          </div>

          {/* If selected hotel */}
          {selectedLocation === "In Hotel" && (
            <div className="flex flex-col space-y-1">
              <CustomLabel
                name="Room No"
                htmlFor="roomNo"
                textSizeClass="text-sm"
              />
              <InputField
                id="roomNo"
                type="text"
                placeholder="Enter Room Number"
                register={register}
              />
              {errors.roomNo && (
                <p className="text-sm text-red-500">{errors.roomNo.message}</p>
              )}
            </div>
          )}

          {/* If selected restaurant */}
          {selectedLocation === "In Restaurant" && (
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
                  placeholder="Enter Table Number"
                  register={register}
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
                <InputField id="arrivalTime" type="time" register={register} />
                {errors.arrivalTime && (
                  <p className="text-sm text-red-500">
                    {errors.arrivalTime.message}
                  </p>
                )}
              </div>
            </>
          )}

          {/* If selected delivery */}
          {selectedLocation === "Delivery Address" && (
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

          <div className="flex flex-col space-y-1">
            <CustomLabel
              name="Need to Add Bill"
              htmlFor="needToAddBill"
              textSizeClass="text-sm"
            />
            {/* <Dropdown
              id="needToAddBill"
              options={['Yes', 'No']}
              register={register}
              placeholder="Yes/No"
              onChange={(value: string) => {
                const isBillAdded = value === 'Yes'; // Convert 'Yes' to true and 'No' to false
                setValue('needToAddBill', isBillAdded, {
                  shouldValidate: true,
                });
              }}
            /> */}
            <Dropdown
              id="needToAddBill"
              options={needToAddBill}
              register={register}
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
          <div className="flex flex-col space-y-1 2xl:col-span-4">
            <CustomLabel
              name="Payment Remark"
              htmlFor="paymentRemark"
              textSizeClass="text-sm"
            />
            <InputField
              id="paymentRemark"
              type="text"
              placeholder="Enter any payment remarks"
              register={register}
            />
          </div>
        </div>

        {/* Customer Details Section */}
        <div className="flex flex-col w-full">
          <div className="flex my-4 ">
            <h1 className="flex text-base font-interBold w-60">
              Customer Details
            </h1>
            <div className="flex items-center w-full">
              <Separator className="w-full bg-[#5B5B5B] opacity-80" />
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            <div className="flex flex-col space-y-1">
              {/* <CustomLabel
                name="Contact Number"
                htmlFor="customer.contactNo"
                textSizeClass="text-sm"
              />
              <InputField
                id="customer.contactNo"
                type="text"
                placeholder="Enter Contact Number"
                register={register}
              /> */}

              <PhoneNumberRounded
                id="customer.contactNo"
                label="Contact Number"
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
              <CustomLabel
                name="Title"
                htmlFor="title"
                textSizeClass="text-sm"
              />
              <Dropdown
                id="customer.title"
                options={titles}
                required={true}
                register={register}
                placeholder="Mr/Mrs/Miss"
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
                placeholder="Enter your First Name"
                required={true}
                register={register}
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
                placeholder="Enter your Last Name"
                required={true}
                register={register}
              />
              {errors.customer?.lastName && (
                <p className="text-sm text-red-500">
                  {errors.customer.lastName.message}
                </p>
              )}
            </div>

            <div className="flex flex-col w-full space-y-1">
              <CustomLabel
                name="Email"
                htmlFor="email"
                textSizeClass="text-sm"
              />
              <InputField
                id="customer.email"
                type="text"
                placeholder="Enter your Email"
                required={true}
                register={register}
              />
              {errors.customer?.email && (
                <p className="text-sm text-red-500">
                  {errors.customer.email.message}
                </p>
              )}
            </div>

            <div className="flex flex-col w-full space-y-1">
              <CustomLabel
                name="On Person Discount (Optional)"
                htmlFor="onPersonDiscount"
                textSizeClass="text-sm"
              />
              <InputField
                id="customer.onPersonDiscount"
                type="text"
                placeholder="Discount in percentage"
                register={register}
              />
            </div>

            <div className="flex flex-col w-full space-y-1">
              <CustomLabel
                name="Coupon Code (Additional)"
                htmlFor="couponCode"
                textSizeClass="text-sm"
              />

              <Dropdown
                id="couponCode"
                options={coupons}
                register={register}
                placeholder="Enter your Coupon Code"
              />
            </div>
          </div>
        </div>

        <div className="flex my-4 ">
          <h1 className="flex text-base font-interBold w-60">Menu Details</h1>
          <div className="flex items-center w-full">
            <Separator className="w-full bg-[#5B5B5B] opacity-80" />
          </div>
        </div>
        <div className="flex flex-col w-full space-y-4">
          <div className="flex gap-6">
            {/* Menu Field */}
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
                  placeholder="Select Menu Item"
                  onChange={(value) => handleMenuItemChange(value)}
                  register={register}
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
                  type="text"
                  value={watch("price")} // Automatically updates when menu item is selected
                  placeholder="Enter Price"
                  required={true}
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
          {/* Display Added Orders */}
          <div className="flex flex-col mt-4">
            {menuDetails.length > 0 && (
              <div className="p-4 space-y-4 rounded-xl border border-[#C4C4C4]">
                <table className="w-full text-left">
                  <tbody>
                    {menuDetails.map((order, index) => {
                      const menuItem = menuItems?.find(
                        (item) => item.value === order.menuId
                      );

                      return (
                        <tr key={index}>
                          <div className="flex w-full gap-6">
                            <div className="w-1/2 ml-10">
                              <td className="py-5 ml-20 text-sm text-gray-600">
                                {menuItem?.label || "N/A"}
                              </td>
                            </div>
                            <div className="flex w-1/2 gap-14 xl:gap-28">
                              <div className="w-1/3 ml-10">
                                <td className="py-5 ml-10 text-sm text-gray-600">
                                  ${menuItem?.price}
                                </td>
                              </div>
                              <div className="w-1/3 ml-20">
                                <td className="py-5 ml-10 text-sm text-gray-600">
                                  {order.quantity}
                                </td>
                              </div>
                              <div className="w-1/3">
                                <td className="py-2 ml-10 text-sm text-gray-600">
                                  <Button
                                    type="button"
                                    onClick={() =>
                                      handleRemoveMenuDetails(index)
                                    }
                                    className="flex text-gray-600 bg-transparent hover:bg-transparent hover:opacity-75"
                                  >
                                    <X className="w-4 h-4" />
                                  </Button>
                                </td>
                              </div>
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
        </div>

        {/* Additional Product Section */}
        <div className="flex my-4">
          <h1 className="flex text-base font-interBold w-60">
            Additional Product
          </h1>
          <div className="flex items-center w-full">
            <Separator className="w-full bg-[#5B5B5B] opacity-80" />
          </div>
        </div>

        <div className="flex flex-col w-full space-y-4">
          <div className="flex gap-6 ">
            {/* <div className="flex flex-1"> */}
            <div className="flex flex-col w-2/5 space-y-1">
              <CustomLabel
                name="Product"
                htmlFor="productName"
                textSizeClass="text-sm"
              />
              <InputField
                id="productName"
                type="text"
                placeholder="Enter Product Name"
                register={register}
              />
            </div>
            {/* </div> */}

            {/* <div className="flex flex-1 gap-6"> */}
            <div className="flex flex-col w-1/5 space-y-1">
              <CustomLabel
                name="Remarks"
                htmlFor="productRemark"
                textSizeClass="text-sm"
              />
              <InputField
                id="productRemark"
                type="text"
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
                type="text"
                placeholder="Enter Price"
                register={register}
              />
            </div>

            <div className="flex flex-col w-1/5 space-y-1">
              <CustomLabel
                name="Bill No (Additional)"
                htmlFor="billNo"
                textSizeClass="text-sm"
              />
              <InputField
                id="billNo"
                type="text"
                placeholder="Enter Bill No"
                register={register}
              />
            </div>

            <div className="flex flex-col justify-end ">
              <Button
                type="button"
                className="bg-transparent border rounded-xl text-placeholderColor border-customRed hover:bg-customPink"
                onClick={addProductToList}
              >
                Add Product
              </Button>
            </div>
            {/* </div> */}
          </div>

          {/* Display Added Products */}
          <div className="flex flex-col">
            {additionalProduct.length > 0 && (
              <div className="p-4 space-y-4 rounded-xl border border-[#C4C4C4]">
                <table className="w-full text-left">
                  <tbody>
                    {additionalProduct.map((product, index) => (
                      <tr key={index}>
                        <div className="flex w-full gap-6">
                          <div className="w-2/5 ml-10">
                            <td className="py-5 ml-20 text-sm text-gray-600">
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
                              <td className="py-5 ml-10 text-sm text-gray-600">
                                {product.billNo}
                              </td>
                            </div>
                            <div className="w-1/5">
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

        <div className="flex justify-end mt-2">
          <div className="flex items-center justify-between gap-20 p-3 border mt- w-fit">
            <CustomLabel
              name="Total Amount"
              htmlFor="subTotal"
              textSizeClass="text-sm"
            />
            <span className="text-sm">${subTotal}</span>
            {/* <InputField
              id="subTotal"
              type="text"
              placeholder="Sub Total"
              value={`$${subTotal}`}
              register={register}
            /> */}
          </div>
        </div>

        <div className="mt-5">
          <CustomLabel name="Note" htmlFor="note" textSizeClass="text-sm" />
          <JoditEditor
            value={noteContent}
            onChange={(content) => setNoteContent(content)}
          />
        </div>

        <div className="fixed top-[90%] -ml-6">
          <PreBillGenerateButton buttonLabel="Pre-Bill Generate" />
        </div>

        <div className="flex justify-end gap-4 mt-36">
          {/* <InvoiceButton
            modalContent={
              <Invoice
                invoiceRef={invoiceRef}
                setInvoiceFile={setInvoiceFile}
              />
            }
          /> */}

          <CustomButton
            name="Back"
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

export default AddNewOrder;
