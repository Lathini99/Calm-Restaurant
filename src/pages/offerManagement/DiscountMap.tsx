import Breadcrumbs from "@/components/breadcrumbs";
import InputField from "@/components/customComponents/InputFiled2";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { useEffect, useState } from "react";
import { MenuCategory } from "@/types";
import { DataTable } from "../../components/offerManagement/data-table";
import { generateColumns } from "../../components/offerManagement/columns";
import { getAllCoupons } from "@/api/couponApi";
import { addDiscountMap, getDiscountConstants } from "@/api/discountMapApi";
import { getAllDiscountMap } from "@/api/discountMapApi";
import { CheckedState } from "@radix-ui/react-checkbox";
import SearchableDropdown from "@/components/customComponents/SearchableDropdown";
import { MdDelete } from "react-icons/md";

const DiscountMap = () => {
  const [menuCategories, setMenuCategories] = useState<MenuCategory[]>([]);
  const [, setData] = useState<MenuCategory[] | null>(null);
  const [errors] = useState<{ [key: string]: string }>({});
  const [coupons, setCoupons] = useState<any[]>([]);
  const [selectAll, setSelectAll] = useState(false);
  const [columns, setColumns] = useState<any[]>([]);
  const [selectedCoupon, setSelectedCoupon] = useState<any[] | any>([]);
  //const [selectedCoupon, setSelectedCoupon] = useState<any | null>(null);

  const [selectedMenuCategories, setSelectedMenuCategories] = useState<
    string[]
  >([]);
  const [discount, setDiscount] = useState<number>(0);

  type MenuCategoryWithDiscount = {
    categoryName: string;
    [couponType: string]: number | string;
  };

  // Use this custom type for the state
  const [dataDiscount, setDataDiscount] = useState<MenuCategoryWithDiscount[]>(
    []
  );

  const fetchMenuCategories = async () => {
    try {
      const response = await getDiscountConstants();
      const menuCategories = response.menuCategory;
      setData(menuCategories);
      setMenuCategories(menuCategories);
    } catch (error) {
      console.error("Error fetching room categories:", error);
    }
  };
  // const fetchMenuCategories = async () => {
  //   try {
  //     const response = await getDiscountConstants();
  //     const menuCategories: BasicMenuCategory[] = response.menuCategory;
  //     setData(menuCategories);
  //     setMenuCategories(menuCategories);
  //   } catch (error) {
  //     console.error("Error fetching menu categories:", error);
  //   }
  // };

  const fetchCoupons = async () => {
    try {
      const response = await getDiscountConstants();
      console.log("Coupons fetched:", response.coupons); // Add this line
      setCoupons(response.coupons);
      const couponNames = response.coupons.map(
        (coupon: any) => coupon.couponName
      );
      console.log("cpopn names", couponNames);
      setColumns(generateColumns(couponNames));
    } catch (error) {
      console.error("Error fetching active coupons:", error);
    }
  };

  const fetchDiscountMaps = async () => {
    try {
      // Fetch all data needed
      const [menuCategoriesResponse, discountMapResponse, couponsResponse] =
        await Promise.all([
          getDiscountConstants(),
          getAllDiscountMap(),
          getAllCoupons(),
        ]);

      // Extract room categories and coupons from the response
      const menuCategories = menuCategoriesResponse.menuCategory;
      const coupons = couponsResponse.coupons;

      // Extract all coupon names
      const allCouponNames = coupons.map((coupon: any) => coupon.couponName);

      // Set columns for all coupons, even if no discounts exist for them
      // setColumns(generateColumns(allCouponNames));

      // Prepare data for the table by ensuring all room categories are present
      const menuCategoryDiscounts: Record<string, any> = {};

      // Initialize with all room categories, even if they have no discounts
      menuCategories.forEach((menuCategory: any) => {
        const categoryName = menuCategory.categoryName;
        menuCategoryDiscounts[categoryName] = { categoryName };

        // Set default value for all coupons as '-'
        allCouponNames.forEach((couponName: string) => {
          menuCategoryDiscounts[categoryName][couponName] = "-";
        });
      });

      // Update discounts for room categories that have discounts
      discountMapResponse.discountMaps.forEach((map: any) => {
        const menuCategory = map.menuCategory;
        const couponName = map.couponName ? map.couponName.couponName : null;
        const discount = map.discount;

        if (menuCategory && menuCategory.categoryName && couponName) {
          const categoryName = menuCategory.categoryName;
          menuCategoryDiscounts[categoryName][couponName] = discount;
        }
      });

      // Convert menuCategoryDiscounts to an array for the DataTable
      const tableData = Object.values(menuCategoryDiscounts);
      setDataDiscount(tableData);
    } catch (error) {
      console.error("Error fetching discount maps:", error);
    }
  };

  // Handle room category selection
  const handleMenuCategoryChange = (
    categoryId: string,
    isChecked: CheckedState
  ) => {
    const isCheckedBoolean = typeof isChecked === "boolean" ? isChecked : false;
    if (isCheckedBoolean) {
      setSelectedMenuCategories((prev) => [...prev, categoryId]);
    } else {
      setSelectedMenuCategories((prev) =>
        prev.filter((id) => id !== categoryId)
      );
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    console.log(selectedCoupon, "coupon data save");
    e.preventDefault();
    try {
      // const couponName = typeof selectedCoupon === 'string' ? selectedCoupon : '';
      const discountMapData = {
        discountMapId: "",
        couponName: selectedCoupon._id,
        menuCategory: selectedMenuCategories,
        discount: discount,
        isDeleted: false,
      };

      const response = await addDiscountMap(discountMapData);
      console.log("Discount Map saved:", response);

      setSelectedCoupon("");
      setDiscount(0);
      setSelectedMenuCategories([]);
      setSelectAll(false);

      await fetchDiscountMaps();
    } catch (error) {
      console.error("Error saving discount map:", error);
    }
  };

  useEffect(() => {
    fetchMenuCategories();
    fetchCoupons();
    fetchDiscountMaps();
  }, []);

  const handleSelectAll = (isChecked: CheckedState) => {
    const isCheckedBoolean = typeof isChecked === "boolean" ? isChecked : false;
    setSelectAll(isCheckedBoolean); // Set Select All state

    // Set or clear all room categories based on select all
    if (isCheckedBoolean) {
      const allMenuCategoryIds = menuCategories.map((category) => category._id);
      setSelectedMenuCategories(allMenuCategoryIds);
    } else {
      setSelectedMenuCategories([]);
    }
  };

  const handleCouponsChange = (couponId: any) => {
    console.log("Selected coupon:", couponId);

    // Ensure we have a valid category object with _id
    const couponIdString =
      couponId && typeof couponId === "object" && couponId?._id
        ? String(couponId._id)
        : String(couponId);

    // Find the selected category based on categoryIdString
    const selectedCoupon = coupons.find(
      (coup) => String(coup._id) === couponIdString
    );

    if (selectedCoupon) {
      setSelectedCoupon(selectedCoupon);
    } else {
      console.log("Category not found");
    }
  };

  return (
    <div className="flex flex-col space-y-4 xl:px-0 md:px-0 w-[80vw] mx-auto overflow-x-hidden">
      <Breadcrumbs
        items={[
          { label: "Offer Management", href: "/discount-map" },
          { label: "Discount Map", href: "", isCurrent: true },
        ]}
      />
      <div className="flex w-full overflow-x-auto">
        <DataTable
          columns={columns}
          data={dataDiscount}
          fetchMenuCategories={fetchMenuCategories}
        />
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-6 gap-6 pt-5">
          <div className="col-span-2 space-y-2">
            <SearchableDropdown
              label="Coupon Type"
              selectedValue={selectedCoupon}
              onValueChange={(value) => handleCouponsChange(value)} // Update selected coupon
              placeholder="Coupon Name"
              error={errors.coupon ? "Please select a valid coupon" : ""}
              displayKey="label" // You don't need this, as 'label' is the default display key
              options={coupons}
            />

            {errors.coupon && (
              <p className="text-xs text-red-500">{errors.coupon}</p>
            )}
          </div>

          <div className="col-span-2">
            <InputField
              id="discount"
              label="Discount(%)"
              placeholder="25%"
              value={discount.toString()}
              onChange={(e) => setDiscount(Number(e.target.value))}
            />
          </div>

          <div className="flex items-end justify-end">
            <Button
              type="submit"
              className="w-full text-sm bg-transparent border font-inter text-wrap border-customRed text-placeholderColor hover:bg-slate-100"
            >
              Add to Discount Map
            </Button>
          </div>
          <div className="flex gap-10">
            <div className="flex items-center space-x-2">
              <label
                htmlFor="select-all"
                className="text-[13px] font-inter text-customSlate2 mt-5"
              >
                Select All
              </label>
              <Checkbox
                className=" mt-5 border-checkBoxColor text-xs disabled:opacity-100 h-6 w-6 data-[state=checked]:bg-customRed data-[state=checked]:text-white"
                id="select-all"
                checked={selectAll}
                onCheckedChange={handleSelectAll}
              />
            </div>
            <div className="flex items-center justify-center pt-4 text-3xl cursor-pointer">
              <MdDelete />
            </div>
          </div>
        </div>

        <div className="flex w-full gap-10 mb-3">
          <div className="flex-1">
            <div className="grid grid-cols-5 mt-4 gap-x-10 gap-y-3 text-customSlate2">
              {menuCategories.map((category, index) => (
                <div key={category._id} className="flex items-center space-x-2">
                  <Checkbox
                    className="border-checkBoxColor text-xs disabled:opacity-100 h-6 w-6 data-[state=checked]:bg-customRed data-[state=checked]:text-white"
                    id={`category-${index}`}
                    checked={selectedMenuCategories.includes(category._id)}
                    onCheckedChange={(isChecked) =>
                      handleMenuCategoryChange(category._id, isChecked)
                    }
                  />
                  <label
                    htmlFor={`category-${index}`}
                    className="text-[13px]  font-inter text-customSlate2"
                  >
                    {category.categoryName}
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default DiscountMap;
