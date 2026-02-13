import OccupancyStatistics from '@/components/dashboard/OccupancyStatistics';
import OrderSummery from '@/components/dashboard/OrderSummery';
import Overview from '@/components/dashboard/Overview';
import TableAvailability from '@/components/dashboard/TableAvailability';
//import { EllipsisVertical } from 'lucide-react';
import { incomeData, expenseData, months } from '@/constants/RevenueData';
import RevenueChart from '@/components/dashboard/RevenueChart';

const Dashboard = () => {
  return (
    <main className="flex flex-col flex-1 gap-4 p-4 overflow-auto md:gap-5 md:p-3">
      <Overview />
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-5">
        <div className="xl:col-span-3 ">
          <OrderSummery />
        </div>
        <div className="xl:col-span-2">
          <RevenueChart
            incomeData={incomeData}
            expenseData={expenseData}
            months={months}
          />
        </div>
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-5">
        <OccupancyStatistics />
        <div className="xl:col-span-2 shadow-[rgba(50,_50,_105,_0.15)_0px_2px_5px_0px,_rgba(0,_0,_0,_0.05)_0px_1px_1px_0px] rounded-lg p-2">
          <div className="flex items-center justify-between py-6 ">
            <h1 className="pl-4 text-lg font-interMedium ">
              Table Availability
            </h1>
            {/* <EllipsisVertical className=" text-secondary" /> */}
          </div>
          <TableAvailability />
        </div>
      </div>
    </main>
  );
};

export default Dashboard;
