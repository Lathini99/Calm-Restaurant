import { useState, useEffect } from "react";
import { columns } from "../../components/coupon/Columns";
import { DataTable } from "../../components/coupon/data-table";
import { Coupons } from "@/types";
import Breadcrumbs from "@/components/breadcrumbs";
import { getAllCoupons } from "@/api/couponApi";

const Coupon = () => {
  const [data, setData] = useState<Coupons[] | null>(null);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [searchValue, setSearchValue] = useState<string>("");
  const [searchField, setSearchField] = useState<string>("couponName");
  const [selectedBranch, setSelectedBranch] = useState<string | undefined>(
    undefined
  );

  const fetchCoupons = async (branchId?: string) => {
    try {
      const response = await getAllCoupons(
        currentPage,
        searchValue,
        searchField,
        branchId
      );
      console.log(response, "coupon response");
      setData(response.coupons);
      setTotalPages(response.totalPages);
    } catch (error) {
      console.error("Error fetching coupons:", error);
    }
  };

  useEffect(() => {
    fetchCoupons(selectedBranch);
  }, [currentPage, searchValue, searchField, selectedBranch]);

  return (
    <div className="flex flex-col space-y-4 xl:px-0 md:px-0 w-[80vw] mx-auto max-w-[1800px]">
      <Breadcrumbs
        items={[
          { label: "Offer Management", href: "/coupons" },
          { label: "Coupon Type", href: "", isCurrent: true },
        ]}
      />
      <DataTable
        columns={columns}
        data={data || []}
        totalPages={totalPages}
        currentPage={currentPage}
        setPage={setCurrentPage}
        totalCoupons={data?.length || 0}
        fetchCoupons={fetchCoupons}
        searchValue={searchValue}
        searchField={searchField}
        setSearchField={setSearchField}
        setSearchValue={setSearchValue}
        selectedBranch={selectedBranch}
        setSelectedBranch={setSelectedBranch}
      />
    </div>
  );
};

export default Coupon;
