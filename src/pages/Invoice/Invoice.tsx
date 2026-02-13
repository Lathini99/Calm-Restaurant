import RestaurantsGrid from "@/components/invoice/restaurantsGrid";
import ExtraGrid from "@/components/invoice/extraGrid";
import {
  Dispatch,
  RefObject,
  SetStateAction,
  useEffect,
  useState,
} from "react";
import api from "@/lib/axiosAuth";
import { useParams } from "react-router-dom";

import jsPDF from "jspdf";
import { Download } from "lucide-react";
import Logo from "@/assets/images/Calm..png";
import InvoiceContainer from "@/components/invoice/invoiceContainer";

interface AddSystemUserProps {
  onClose?: () => void;
  invoiceRef?: RefObject<HTMLDivElement>;
  setInvoiceFile: Dispatch<SetStateAction<any>>;
}

const Invoice: React.FC<AddSystemUserProps> = ({
  onClose = () => {},
  invoiceRef,
  setInvoiceFile,
}) => {
  const { id } = useParams<{ id: string }>();
  const [invoice, setInvoice] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [, setLoading] = useState<boolean>(true);

  console.log("🚀 ~ invoice:", invoice);

  useEffect(() => {
    async function fetchReservation() {
      try {
        const response = await api.get(`/confirmOrders/${id}`);
        setInvoice(response.data.data);
      } catch (error) {
        console.error("Error fetching order:", error);
        setError("Failed to fetch order details.");
      } finally {
        setLoading(false);
      }
    }
    fetchReservation();
  }, [id]);

  const downloadPDF = () => {
    const doc = new jsPDF("p", "pt", "a4");
    if (invoiceRef && invoiceRef.current) {
      doc.html(invoiceRef.current, {
        callback: (pdf) => {
          const pdfBlob = pdf.output("blob");
          setInvoiceFile(pdfBlob);
          pdf.save(`Invoice-${id}.pdf`);
        },
        x: 10,
        y: 10,
        html2canvas: {
          scale: 0.72,
          letterRendering: true,
          useCORS: true,
        },
      });
    }
  };

  // const addUnderline = (
  //   doc: jsPDF,
  //   text: string,
  //   x: number,
  //   y: number,
  //   fontSize: number
  // ) => {
  //   const textWidth = doc.getTextWidth(text); // Calculate the width of the text
  //   const lineHeight = fontSize * 1.2; // Space for the line (based on font size)

  //   // Draw a line under the text
  //   doc.setLineWidth(0.5);
  //   doc.line(x, y + lineHeight, x + textWidth, y + lineHeight); // Line under text
  // };

  if (error) {
    return <div>{error}</div>;
  }

  if (!invoice) {
    return <></>;
  }

  const customer = invoice.customer || {};

  // Use order creation date for consistency in pricing
  const creationDate = new Date(invoice.createdAt).toLocaleDateString();

  // Map restaurant details directly from invoice response
  const mappedRestaurantDetails = (invoice.menuDetails || []).map(
    (menu: any) => ({
      id: menu._id,
      description: menu.menuId.foodName,
      date: creationDate,
      quantity: menu.quantity,
      unitPrice: menu.menuId.price,
      total: parseFloat(menu.price),
    })
  );

  // Map extra activities details directly from invoice response
  const mappedAdditionalActivities = (invoice.productDetails || []).map(
    (product: any) => ({
      id: product._id,
      description: product.productName,
      date: creationDate,
      quantity: 1,
      unitPrice: parseFloat(product.productPrice),
      total: parseFloat(product.productPrice),
    })
  );

  // Subtotal calculation
  const restaurantPrice = mappedRestaurantDetails.reduce(
    (total: number, restaurant: any) => total + restaurant.total,
    0
  );
  const activityPrice = mappedAdditionalActivities.reduce(
    (total: number, activity: any) => total + activity.total,
    0
  );
  const subTotal = restaurantPrice + activityPrice;

  // Discount Calculation
  const onPersonDiscountValue = parseFloat(
    customer.onPersonDiscount?.replace("%", "") || "0"
  );
  const onPersonDiscountCal = subTotal * (onPersonDiscountValue / 100);

  // Total amount (subtotal - discount)
  const totalAmount = subTotal - onPersonDiscountCal;

  // Total payment made
  const totalPayment = (invoice.paymentDetails || []).reduce(
    (total: number, payment: any) => {
      return total + parseFloat(payment.paymentAmount);
    },
    0
  );

  // Balance due (total amount - total payment)
  const balanceDue = totalAmount - totalPayment;

  const stayDetails = {
    checkIn: new Date(invoice.checkIn).toLocaleDateString(),
    checkOut: new Date(invoice.checkOut).toLocaleDateString(),
    totalDays: Math.ceil(
      (new Date(invoice.checkOut).getTime() -
        new Date(invoice.checkIn).getTime()) /
        (1000 * 60 * 60 * 24)
    ),
    ratePerDay: 200,
    guestCount: invoice.guestCountAdult + invoice.guestCountChild,
  };

  return (
    <div>
      <InvoiceContainer
        open={true}
        onOpenChange={onClose}
        // headerClassName="bg-black p-4 text-white"
      >
        {/* Download PDF Button */}
        <div className="flex justify-end">
          <button
            onClick={downloadPDF}
            className="bg-primary p-2 z-[99] rounded-lg"
          >
            <Download className="w-4 h-4 text-white" />
          </button>
        </div>
        <div
          className="max-w-[810px] p-6 w-full overflow-auto mt-5"
          ref={invoiceRef}
          style={{ fontFamily: "Roboto, sans-serif", letterSpacing: "0.2px" }}
        >
          <div className="flex items-center justify-between pb-10">
            <div className="w-1/2">
              <img src={Logo} alt="Logo" className="h-10" />
            </div>
            <div className="flex w-1/2 text-xs text-left">
              <div className="flex flex-col w-1/3 gap-2">
                <p>Web</p>
                <p>Contact No</p>
                <p>Email</p>
              </div>
              <div className="flex flex-col w-2/3 gap-2">
                <p>: www.calmhotel.com</p>
                <p>: +94 75765765</p>
                <p>: reservations@calm.com</p>
              </div>
              <div className="w-1/3">
                <p>Calm (Pvt)Ltd</p>
                <p>Waligama,</p>
                <p>Matara,</p>
                <p>Sri Lanka.</p>
              </div>
            </div>
          </div>
          <div>
            <div className="grid grid-cols-2 gap-20">
              <div className="mb-6">
                <h2
                  className="pb-5 text-base font-bold"
                  style={{ textDecoration: "underline" }}
                >
                  Customer Details
                </h2>
                <div className="flex w-full text-xs text-left">
                  <div className="flex flex-col w-1/2 gap-2">
                    <p>Name</p>
                    <p>Contact Number</p>
                    <p>NIC / Passport</p>
                    <p>Country</p>
                    <p>Email</p>
                    <p>Coupon Type</p>
                  </div>
                  <div className="flex flex-col w-1/2 gap-2 text-right">
                    <p>{`${customer.firstName} ${customer.lastName}`}</p>
                    <p>{customer.contactNo}</p>
                    <p>{customer.nic || "N/A"}</p>
                    <p>{customer.country || "N/A"}</p>
                    <p>{customer.email}</p>
                    <p>{invoice.coupon?.couponName || "N/A"}</p>
                  </div>
                </div>
              </div>
              <div className="mb-6">
                <h2
                  className="pb-5 text-base font-bold"
                  style={{ textDecoration: "underline" }}
                >
                  Stay Details
                </h2>
                <div className="flex w-full text-xs text-left">
                  <div className="flex flex-col w-1/2 gap-2">
                    <p>Arrival Date & Time</p>
                    <p>Departure Date & Time</p>
                    <p>No of guests</p>
                  </div>
                  <div className="flex flex-col w-1/2 gap-2 text-right">
                    <p>{stayDetails?.checkIn || "N/A"}</p>
                    <p>{stayDetails?.checkOut || "N/A"}</p>
                    <p>{stayDetails?.guestCount || "N/A"}</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h2
                className="pb-3 text-base font-bold font-roboto"
                style={{ textDecoration: "underline" }}
              >
                Bill Description
              </h2>

              <h2
                className="pb-5 text-sm font-bold font-roboto"
                style={{ textDecoration: "underline" }}
              >
                Restaurants
              </h2>
              <RestaurantsGrid restaurantDetails={mappedRestaurantDetails} />

              <h2
                className="pb-5 text-sm font-bold font-roboto"
                style={{ textDecoration: "underline" }}
              >
                Extra
              </h2>
              <ExtraGrid data={mappedAdditionalActivities} />
            </div>
            <div className="flex justify-end">
              <div className="flex w-1/2 text-sm font-medium text-left">
                <div className="flex flex-col w-2/3 gap-[7px]">
                  <p>Sub Total</p>
                  <p>On Person Discount</p>
                  <p>Total Amount</p>
                  <p>Total Payment</p>
                  <p>Balance Due</p>
                </div>
                <div className="flex flex-col w-1/3 gap-[6px] text-right">
                  <p className="border-b-[1.13px] border-transparent pr-5">
                    ${subTotal.toFixed(2)}
                  </p>
                  <p className="border-b-[1.13px] border-[#E8F1FD] pr-5">
                    ${onPersonDiscountCal.toFixed(2)}
                  </p>
                  <p className="border-b-[1.13px] border-[#E8F1FD] pr-5">
                    ${totalAmount.toFixed(2)}
                  </p>
                  <p className="border-b-[1.13px] border-[#E8F1FD] pr-5">
                    ${totalPayment.toFixed(2)}
                  </p>
                  <p className="border-b-[1.13px] border-[#E8F1FD] pr-5">
                    ${balanceDue.toFixed(2)}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center pt-10 text-xs font-normal">
              <p>
                Service Charges & all government taxes are included in this
                invoice
              </p>
              <p>
                If you have any questions about this invoice, please contact +94
                75765765 | reservations@calm.com
              </p>
            </div>
          </div>
        </div>
      </InvoiceContainer>
    </div>
  );
};

export default Invoice;
