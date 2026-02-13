import TableCard from './TableCard';
import { tableData } from '@/constants/TableData';

const TableAvailability = () => {
  return (
    <div className="flex flex-col px-4 mt-10 space-y-7 font-inter ">
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-6 xl:grid-cols-7 2xl:grid-cols-10">
        {tableData.map((table, tableIndex) => (
          <TableCard
            key={tableIndex}
            tableNumber={table.tableNo}
            tableStatus={table.status}
          />
        ))}
      </div>

      {/* Legend for the table statuses */}
      <div className="flex gap-10 pt-10">
        <div className="flex items-center gap-4">
          <div className="w-4 h-4 rounded-full bg-customGreen4"></div>
          <p className="text-xs">Available</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-4 h-4 rounded-full bg-customPink4"></div>
          <p className="text-xs">Reserved</p>
        </div>
      </div>
    </div>
  );
};

export default TableAvailability;
