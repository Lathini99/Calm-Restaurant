import React, { useEffect, useState } from 'react';
// import { fetchHotelOverview } from '@/api/dashboardApi';
import OverviewCard from './OverviewCard'; // Adjust the import path
import {
  BedDouble,
  BookCheck,
  CopyCheck,
  Hotel,
  LampWallUp,
} from 'lucide-react';
import { fetchHotelOverview } from '@/api/dashboardApi';

interface HotelOverview {
  todaysActiveCheckIns: any;
  todaysCompletedCheckOuts: number;
  totalInHotel: {
    adults: number;
    children: number;
  };
  totalAvailableRooms: number;
  totalOccupiedRooms: number;
  totalMaintenanceRooms: number;
}

const defaultHotelOverview: HotelOverview = {
  todaysActiveCheckIns: 0,
  todaysCompletedCheckOuts: 0,
  totalInHotel: {
    adults: 0,
    children: 0,
  },
  totalAvailableRooms: 0,
  totalOccupiedRooms: 0,
  totalMaintenanceRooms: 0,
};

const Overview: React.FC = () => {
  const [hotelData, setHotelData] =
    useState<HotelOverview>(defaultHotelOverview);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchHotelOverview();
        setHotelData(data);
        console.log('overview', data);
      } catch (error) {
        setError('Failed to load data');
      }
    };

    fetchData();
  }, []);

  const totalInHotel =
    hotelData.totalInHotel.adults + hotelData.totalInHotel.children;

  return (
    <div>
      {error && <div>{error}</div>}
      <h1 className="font-interMedium text-xl text-black">Overview</h1>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-5 mt-3">
        <OverviewCard
          title="Total Menus"
          subtitle="Today's"
          value={hotelData.todaysActiveCheckIns.todaysActiveCheckIns}
          className="border-l-8 border-blue-500 h-full"
          icon={<BookCheck className="text-blue-500" />}
        />
        <OverviewCard
          title="Total Revenue"
          subtitle="Today's"
          value={hotelData.todaysCompletedCheckOuts}
          className="border-l-8 border-green-500 h-full"
          icon={<CopyCheck className="text-green-500" />}
        />
        <OverviewCard
          title="Total Orders"
          subtitle="Total"
          value={totalInHotel}
          className="border-l-8 border-red-500 h-full"
          icon={<Hotel className="text-red-500" />}
        />
        <OverviewCard
          title="Total Customer"
          subtitle="Total"
          value={hotelData.totalAvailableRooms}
          className="border-l-8 border-yellow-500 h-full"
          icon={<BedDouble className="text-yellow-500" />}
        />
        <OverviewCard
          title="Take Away Order"
          subtitle="Total"
          value={hotelData.totalOccupiedRooms}
          className="border-l-8 border-purple-500 h-full"
          icon={<LampWallUp className="text-purple-500" />}
        />
        {/* <OverviewCard
          title="Maintenance Room"
          subtitle="Total"
          value={hotelData.totalMaintenanceRooms}
          className="border-l-8 border-orange-500 h-full"
          icon={<Construction className="text-orange-500" />}
        /> */}
      </div>
    </div>
  );
};

export default Overview;
