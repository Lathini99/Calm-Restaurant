import { useState } from 'react';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';

import { CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

// Predefined data for each period
const monthlyData = [
  { period: 'January', desktop: 186 },
  { period: 'February', desktop: 305 },
  { period: 'March', desktop: 237 },
  { period: 'April', desktop: 73 },
  { period: 'May', desktop: 209 },
  { period: 'June', desktop: 214 },
  { period: 'July', desktop: 220 },
  { period: 'August', desktop: 110 },
  { period: 'September', desktop: 189 },
  { period: 'October', desktop: 200 },
  { period: 'November', desktop: 156 },
  { period: 'December', desktop: 214 },
];

const quarterlyData = [
  { period: 'Q1', desktop: 728 },
  { period: 'Q2', desktop: 496 },
  { period: 'Q3', desktop: 519 },
  { period: 'Q4', desktop: 570 },
];

const yearlyData = [
  { period: '2020', desktop: 2345 },
  { period: '2021', desktop: 2870 },
  { period: '2022', desktop: 3200 },
  { period: '2023', desktop: 2850 },
];

const chartConfig = {
  desktop: {
    label: 'Desktop',
    color: '#C3375F',
  },
} satisfies ChartConfig;

const OccupancyStatistics = () => {
  // State to track selected period
  const [period, setPeriod] = useState('monthly');

  // Function to get the correct data based on the selected period
  const getData = () => {
    switch (period) {
      case 'monthly':
        return monthlyData;
      case 'quarterly':
        return quarterlyData;
      case 'yearly':
        return yearlyData;
      default:
        return monthlyData;
    }
  };

  const chartData = getData();
  const total = chartData.reduce((acc, { desktop }) => acc + desktop, 0);

  return (
    <div className="border-none xl:col-span-3 shadow-[rgba(50,_50,_105,_0.15)_0px_2px_5px_0px,_rgba(0,_0,_0,_0.05)_0px_1px_1px_0px] p-3 rounded-lg">
      <CardHeader className="flex flex-row items-center justify-between px-3">
        <CardTitle className="p-0 m-0 text-lg font-medium font-interMedium">Order Statistics</CardTitle>
        {/* Dropdown to select period */}
        <Select value={period} onValueChange={(value) => setPeriod(value)}>
          <SelectTrigger className="w-[130px] border-secondary rounded-lg font-interMedium text-secondary">
            <SelectValue placeholder="Select Period" />
          </SelectTrigger>
          <SelectContent className="no-scrollbar">
            <SelectItem value="monthly">Monthly</SelectItem>
            <SelectItem value="quarterly">Quarterly</SelectItem>
            <SelectItem value="yearly">Yearly</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="max-h-[350px] w-full">
          <BarChart accessibilityLayer data={chartData} barCategoryGap="25%">
            <defs>
              <linearGradient id="customGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#C3375F" />
                <stop offset="100%" stopColor="#F498AA" />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="period"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => {
                if (period === 'monthly') {
                  return value.slice(0, 3); // Show 'Jan', 'Feb', etc.
                }
                return value; // Show full period name for yearly and quarterly
              }}
              stroke="black"
            />
            <YAxis
              tickFormatter={(value) =>
                `${((value / total) * 100).toFixed(0)}%`
              }
              tickLine={false}
              axisLine={false}
              stroke="black"
              orientation="left"
            />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <Bar dataKey="desktop" fill="url(#customGradient)" radius={0} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </div>
  );
};

export default OccupancyStatistics;
