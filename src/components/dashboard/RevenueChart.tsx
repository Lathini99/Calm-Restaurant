import React, { useState } from 'react';
import { Line } from 'react-chartjs-2';
import income from '../../assets/images/Dashboard/income.png';
import expense from '../../assets/images/Dashboard/expense.png';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  ChartOptions,
} from 'chart.js';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

// Register the necessary chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip
);

interface RevenueChartProps {
  incomeData: number[];
  expenseData: number[];
  months: string[];
}

const RevenueChart: React.FC<RevenueChartProps> = ({
  incomeData,
  expenseData,
  months,
}) => {
  // Data for the line chart
  const data = {
    labels: months,
    datasets: [
      {
        label: 'Income',
        data: incomeData,
        borderColor: '#D11648',
        backgroundColor: '#D11648',
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 0,
      },
      {
        label: 'Expense',
        data: expenseData,
        borderColor: '#2D2FF0',
        backgroundColor: '#2D2FF0',
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 0,
      },
    ],
  };

  const minY = Math.min(...incomeData, ...expenseData) - 1;
  const maxY = Math.max(...incomeData, ...expenseData) + 1;

  const options: ChartOptions<'line'> = {
    responsive: true,
    plugins: {
      title: {
        display: false,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: 'black',
        },
      },
      y: {
        beginAtZero: false,
        min: minY,
        max: maxY,
        ticks: {
          stepSize: 1,
          color: 'black',
        },
      },
    },
  };
  const [period, setPeriod] = useState('monthly');

  return (
    <div className="w-full h-full p-4 bg-white border border-[#F0F0F0] shadow-[rgba(50,_50,_105,_0.15)_0px_2px_5px_0px,_rgba(0,_0,_0,_0.05)_0px_1px_1px_0px] rounded-[8px] space-y-5 2xl:space-y-10">
      <div className="flex items-center justify-between mb-4">
        <div className="space-y-1">
          <h2 className="text-lg font-interMedium">Revenue</h2>
          <p className="text-xs text-black font-inter">
            Lorem ipsum dolor sit amet consectetur.
          </p>
        </div>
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
        {/* <button className="px-4 py-1 text-sm text-gray-700 bg-gray-100 rounded-md">
          Monthly 
        </button> */}
      </div>
      {/* Legend */}
      <div className="flex items-center justify-between mt-4">
        <div className="flex gap-8">
          <div className="flex items-center">
            <div className="w-3 h-3 mr-2 bg-[#D11648] rounded-sm"></div>
            <p className="text-[10px] font-inter">Income</p>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 mr-2 bg-[#2D2FF0] rounded-sm"></div>
            <p className="text-[10px] font-inter">Expense</p>
          </div>
        </div>
        <div className="flex gap-8">
          <div className="flex items-center gap-2">
            <img src={income} className="h-3 w-7" />
            <div>
              <p className="text-[8px] font-roboto">Income:</p>
              <p className="text-[10px] font-roboto">
                ${incomeData.reduce((acc, val) => acc + val, 0).toFixed(2)}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <img src={expense} className="h-3 w-7" />
            <div>
              <p className="text-[8px] font-roboto">Expense:</p>
              <p className="text-[10px] font-roboto">
                ${expenseData.reduce((acc, val) => acc + val, 0).toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Chart */}
      <Line data={data} options={options} />
    </div>
  );
};

export default RevenueChart;
