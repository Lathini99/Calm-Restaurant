import { FC } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../ui/accordion';
import InputField from '@/components/customComponents/InputField';
import CustomLabel from '@/components/customComponents/CustomLabel';
import { FileUpload } from './FileUpload';
import Dropdown from '@/components/Dropdown';

// const handleFileChange = async () => {

// };

// Define the structure of your form data
// interface GuestDetailsFormValues {
//     guestFirstName: string[];
//     guestLastName: string[];
//     guestTitle: string[];
//     guestNic: string[];
// }

// Define the props for the component
interface GuestDetailsProps {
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

const GuestDetails: FC<GuestDetailsProps> = ({
  register,
  index,
  errors,
  options,
  setValue,
  setError,
}) => (
  <div className="mb-4">
    <Accordion type="single" collapsible>
      {/* {
                errors
                    ? (Object.keys(errors) as Array<keyof typeof errors>).map((key) => (
                        <p className="text-red-500 text-sm" key={key}>
                            {errors[key]?.message}
                        </p>
                    ))
                    : ''
            } */}
      <AccordionItem value="item-1" className="px-10">
        <AccordionTrigger>
          <div className="flex my-4 w-full">
            <h2 className="font-normal text-customGray2 font-inter flex text-sm">
              {' '}
              {index + 1} Guest
            </h2>
          </div>
        </AccordionTrigger>
        <AccordionContent>
          <div className="grid grid-cols-2 gap-6 ">
            <div className="flex flex-col space-y-1 w-full">
              <CustomLabel
                name="Contact Number"
                htmlFor="contactNumber"
                textSizeClass="text-sm"
              />
              <InputField
                id={`guests.${index}.contactNo`}
                required={true}
                placeholder="Enter your Contact Number"
                register={register}
              />
              {errors?.contactNo && (
                <p className="text-red-500 text-sm">
                  {errors.contactNo.message}
                </p>
              )}
            </div>
            <div className="flex flex-col space-y-1 w-full">
              <CustomLabel
                name="Title"
                htmlFor="title"
                textSizeClass="text-sm"
              />
              <Dropdown
                id={`guests.${index}.title`}
                options={options.titles}
                register={register}
                placeholder="Mr/Mrs/Miss"
                required={true}
              />
              {errors?.title && (
                <p className="text-red-500 text-sm">{errors.title.message}</p>
              )}
            </div>
            <div className="flex flex-col space-y-1 w-full">
              <CustomLabel
                name="First Name"
                htmlFor="firstName"
                textSizeClass="text-sm"
              />
              <InputField
                id={`guests.${index}.firstName`}
                required={true}
                placeholder="Enter your First Name"
                register={register}
              />
              {errors?.firstName && (
                <p className="text-red-500 text-sm">
                  {errors.firstName.message}
                </p>
              )}
            </div>
            <div className="flex flex-col space-y-1 w-full">
              <CustomLabel
                name="Last Name"
                htmlFor="lastName"
                textSizeClass="text-sm"
              />
              <InputField
                id={`guests.${index}.lastName`}
                required={true}
                placeholder="Enter your Last Name"
                register={register}
              />
              {errors?.lastName && (
                <p className="text-red-500 text-sm">
                  {errors.lastName.message}
                </p>
              )}
            </div>

            <div className="flex flex-col space-y-1 w-full">
              <CustomLabel
                name="Email"
                htmlFor="email"
                textSizeClass="text-sm"
              />
              <InputField
                id={`guests.${index}.email`}
                required={true}
                placeholder="Enter your Email"
                register={register}
              />
              {errors?.email && (
                <p className="text-red-500 text-sm">{errors.email.message}</p>
              )}
            </div>

            <div className="flex flex-col space-y-1 w-full">
              <CustomLabel
                name="NIC / Passport Number"
                htmlFor="nic"
                textSizeClass="text-sm"
              />
              <InputField
                id={`guests.${index}.nic`}
                required={true}
                placeholder="Enter your NIC / Passport Number"
                register={register}
              />
              {errors?.nic && (
                <p className="text-red-500 text-sm">{errors.nic.message}</p>
              )}
            </div>

            <div className="flex flex-col space-y-1 w-full">
              <CustomLabel
                name="Country"
                htmlFor="country"
                textSizeClass="text-sm"
              />
              {/* <InputField
                id={`guests.${index}.country`}
                required={true}
                placeholder="Enter your Country"
                register={register}
              /> */}
              <Dropdown
                id={`guests.${index}.country`}
                options={options.countries}
                register={register}
                placeholder="Select your Country"
                required={true}
              />
              {errors?.country && (
                <p className="text-red-500 text-sm">{errors.country.message}</p>
              )}
            </div>
            <div className="flex flex-col space-y-1 w-full"></div>
            {/* <div className='flex flex-col space-y-1 w-full'>
                            <CustomLabel name="NIC / Passport Front View" htmlFor='nicFront' textSizeClass="text-sm" />
                            <div className="flex items-center relative">
                                <Upload className="absolute w-5 left-2 top-1/2 transform -translate-y-1/2 text-[#C4C4C4]" />
                                <Input
                                    id="nicFront"
                                    type="file"
                                    onChange={handleFileChange}
                                    className="text-secondary h-20  border-placeholderColor"
                                />
                            </div>
                        </div> */}
            {/* <div className='flex flex-col space-y-1 w-full'>
                            <CustomLabel name="NIC / Passport Back View" htmlFor='nicBack' textSizeClass="text-sm" />
                            <div className="flex items-center relative">
                                <Upload className="absolute w-5 left-2 top-1/2 transform -translate-y-1/2 text-[#C4C4C4]" />
                                <Input
                                    id="nicBack"
                                    type="file"
                                    onChange={handleFileChange}
                                    className="text-secondary h-20  border-placeholderColor"
                                />
                            </div>
                        </div> */}
            <FileUpload
              id={`guests.${index}.nicFront`}
              errors={errors}
              label="NIC / Passport Front View"
              register={register}
              setError={setError}
              setValue={setValue}
            />
            <FileUpload
              id={`guests.${index}.nicBack`}
              errors={errors}
              label="NIC / Passport Back View"
              register={register}
              setError={setError}
              setValue={setValue}
            />
          </div>

          <div className="flex w-full gap-10"></div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  </div>
);

export default GuestDetails;
