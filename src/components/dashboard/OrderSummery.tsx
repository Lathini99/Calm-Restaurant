import Cart from './CartComponent';
import CustomCircularChart from './CustomCircularChart';
import ButtonGroup from './DaysButton';
import RatingBar from './RatingBar';
import { scores } from '@/constants/CircularChart';

function OrderSummery() {
  const buttonLabels = ['Monthly', 'Weekly', 'Today'];
  const totalScore = scores.reduce((acc, curr) => acc + curr.value, 0);

  return (
    <div className=" border border-customLightGray shadow-[rgba(50,_50,_105,_0.15)_0px_2px_5px_0px,_rgba(0,_0,_0,_0.05)_0px_1px_1px_0px] rounded-[8px] flex flex-col gap-6 p-4 h-full ">
      {/* topic */}
      <div className="flex justify-between">
        <div className="space-y-1">
          <h1 className="text-lg font-semibold font-inter">Order Summary</h1>
          <p className="text-xs font-inter">Lorem ipsum dolor sit amet consectetur.</p>
        </div>
        <div>
          <ButtonGroup
            labels={buttonLabels}
            bgColor="bg-[#FFEEF1]"
            hoverColor="bg-white"
            borderColor="border-[#FFEEF1]"
          />
        </div>
      </div>
      {/* new orders */}
      <div className="flex p-2 items-center border border-[px-2] rounded bg-[#FFEEF1] justify-between">
        <div className="flex gap-4">
          <div className="border border-[#C3375F] bg-[#C3375F] rounded px-4 text-white text-xs font-inter">
            30
          </div>
          <div className="flex items-center gap-2">
            <div className="self-center text-sm font-medium font-inter">
              New Orders
            </div>
            <div className="w-1 h-1 rounded-full md:h-2 md:w-2 bg-customRed"></div>
          </div>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <div className="self-center text-[10px] font-medium font-inter">
              New Orders
            </div>
            <div className="w-1 h-1 rounded-full md:h-2 md:w-2 bg-customRed"></div>
          </div>
        </div>
      </div>
      {/* carts */}
      <div className="grid grid-cols-1 gap-20 sm:grid-cols-3">
        <Cart title="On delivery" count={54} borderColor="border-[#D0D3D9]" />
        <Cart title="Delivered" count={30} borderColor="border-[#D0D3D9]" />
        <Cart title="Canceled" count={16} borderColor="border-[#D0D3D9]" />
      </div>
      {/* graphs */}
      <div className="flex flex-col items-center gap-10 2xl:gap-20 md:flex-row">
        <div className="flex items-center justify-center w-1/3">
          <CustomCircularChart scores={scores} />
        </div>
        <div className="w-full space-y-4 md:w-1/2">
          {scores.map((item, index) => (
            <RatingBar
              key={index}
              label={item.label}
              score={item.value} // Use `value` as `score`
              totalScore={totalScore} // Pass total score
              color={item.color}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default OrderSummery;
