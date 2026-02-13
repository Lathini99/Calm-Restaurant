import { FC } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../ui/accordion';
import InputField from '@/components/customComponents/InputField';
import CustomLabel from '@/components/customComponents/CustomLabel';
import Dropdown from '@/components/Dropdown';
import { Checkbox } from '../ui/checkbox';

// Define the props for the component
// interface RoomDetailsProps {
//   index?: number;
//   register: UseFormRegister<RoomDetailsFormValues>;
//   onRemove?: (index: number) => void;
// }

interface RoomDetailsProps {
  index: number;
  register: any;
  onRemove?: (index: number) => void;
  errors?: any;
  options: {
    titles: string[];
    countries: string[];
  };
  setValue?: any;
  setError?: any;
}

const RoomDetails: FC<RoomDetailsProps> = ({ register }) => (
  <div className="mb-4">
    <Accordion type="single" collapsible>
      <AccordionItem value="item-1" className="px-10">
        <AccordionTrigger>
          <div className="flex my-4 w-full">
            <h2 className="font-normal text-customGray2 font-inter flex text-sm">
              {' '}
              01 Room
            </h2>
          </div>
        </AccordionTrigger>
        <AccordionContent>
          <div className="grid grid-cols-2 gap-6 ">
            <div className="flex flex-col space-y-1 w-full">
              <CustomLabel
                name="Room Category"
                htmlFor="contactNumber"
                textSizeClass="text-sm"
              />
              <Dropdown
                id="roomCategory"
                options={['Value 1', 'Value 2', 'Value 3']}
                register={register}
                placeholder="Select your Room Category"
              />
            </div>

            <div className="flex flex-col space-y-1 w-full">
              <CustomLabel
                name="Room Board Type"
                htmlFor="roomBoardType"
                textSizeClass="text-sm"
              />
              <Dropdown
                id="roomBoardType"
                options={['Value 1', 'Value 2', 'Value 3']}
                register={register}
                placeholder="Select your Room Category(Full, Half, Bed & Breakfast)"
              />
            </div>

            <div className="flex flex-col space-y-1 w-full">
              <CustomLabel
                name="Room No"
                htmlFor="roomNo"
                textSizeClass="text-sm"
              />
              <Dropdown
                id="roomNo"
                options={['Value 1', 'Value 2', 'Value 3']}
                register={register}
                placeholder="Select Room Number"
              />
            </div>

            <div className="flex flex-col space-y-1 w-full">
              <CustomLabel
                name="Guest Name"
                htmlFor="guestName"
                textSizeClass="text-sm"
              />
              <InputField
                id="guestName"
                register={register}
                placeholder="jony"
                required={true}
              />
            </div>
          </div>

          <div className="flex items-center space-x-2 mb-8 mt-4">
            <Checkbox className="border-placeholderColor" id="terms" />

            <CustomLabel
              name="Extra bed"
              htmlFor="terms"
              textSizeClass="text-sm"
            />
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  </div>
);

export default RoomDetails;
