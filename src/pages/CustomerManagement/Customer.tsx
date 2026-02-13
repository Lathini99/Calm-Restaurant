import Breadcrumbs from '@/components/breadcrumbs';
import CustomButton from '@/components/buttons/CustomButton';
import {
  AddCustomerFormValues,
  AddCustomerSchema,
} from '@/validations/customer.validation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import {
  getCustomerConstants,
  addCustomer,
  updateCustomer,
  getCustomerById,
} from '@/api/customerApi';
import { Customer } from '@/types';
import SearchableDropdown from '@/components/customComponents/SearchableDropdown';
import InputField2 from '@/components/customComponents/InputFiled2';
import { useParams } from 'react-router-dom';
import PhoneNumberFiled from '@/components/customComponents/phoneNumberField';
import MultiSelectDropdown from '@/components/customComponents/MultiSelectDropdown';
import axios from 'axios';

interface CustomerPageProps {
  id?: string;
  onClose?: () => void;
  action?: 'view' | 'edit';
  fetchCustomers?: () => void;
}

const CustomerPage = ({
  onClose,
  action,
  fetchCustomers,
}: CustomerPageProps) => {
  const { id } = useParams<{ id: string }>();
  const isViewMode = action === 'view';
  const isEditMode = action === 'edit';

  const navigate = useNavigate();
  const initialCustomerState = {
    firstName: '',
    lastName: '',
    title: '',
    branch: [] as { _id: string; name: string }[],
    branchId: [] as { _id: string; branchName: string }[],
    contactNo: '',
    email: '',
    country: '',
    customerId: '',
  };

  const [customer, setCustomer] =
    useState<Omit<Customer, '_id' | 'createdAt' | 'updatedAt' | '__v'>>(
      initialCustomerState
    );
  const [error, setError] = useState<{ [key: string]: string }>({});
  const [branches, setBranches] = useState<any[]>([]);
  const [title, setTitle] = useState<any[]>([]);
  const [country, setCountry] = useState<any[]>([]);
  //const [errors, _] = useState<{ [key: string]: string }>({});

  const fetchTitle = async () => {
    try {
      const TitleData = await getCustomerConstants();
      const TitleArray = Array.isArray(TitleData.titles)
        ? TitleData.titles
        : Object.values(TitleData.titles);
      setTitle(TitleArray);
    } catch (error) {}
  };

  const fetchCountry = async () => {
    try {
      const countryData = await getCustomerConstants();
      setCountry(countryData.countries);
    } catch (error) {}
  };
  useEffect(() => {
    fetchTitle();
    fetchCountry();
  }, []);

  useEffect(() => {
    const storedBranches = sessionStorage.getItem('branches');
    if (storedBranches) {
      const parsedBranches = JSON.parse(storedBranches);
      setBranches(parsedBranches);
      console.log('Branches from sessionStorage:', parsedBranches);
    }
  }, []);

  useEffect(() => {
    if (id && (isEditMode || isViewMode)) {
      const fetchCustomer = async () => {
        try {
          const customerData = await getCustomerById(id);
          console.log(customerData, 'select customer');

          if (customerData) {
            const storedBranches = sessionStorage.getItem('branches');
            const parsedBranches = storedBranches
              ? JSON.parse(storedBranches)
              : [];

            // Map branchId from customerData to the branch details stored in sessionStorage
            const updatedBranches = Array.isArray(customerData.branchId)
              ? customerData.branchId.map((branchId: any) => {
                  const branch = parsedBranches.find(
                    (b: { _id: string; name: string }) => b._id === branchId
                  ); // Match by _id
                  return branch
                    ? { _id: branch._id, name: branch.name }
                    : { _id: branchId, name: 'Unknown Branch' }; // Fallback for unknown branch
                })
              : [];

            console.log('Updated branches for customer:', updatedBranches);

            // Set customer state with the updated branches
            setCustomer({
              ...customerData,
              branch: updatedBranches,
            });
          }
        } catch (error) {
          console.error('Error fetching customer:', error);
        }
      };
      fetchCustomer();
    }
  }, [id, isEditMode, isViewMode]);

  const handleTitleChange = (selectTitle: any) => {
    if (isViewMode) return;

    setCustomer((prevCustomer) => ({
      ...prevCustomer,
      title: selectTitle,
    }));

    setError((prev) => ({ ...prev, title: '' }));
  };

  const handleBranchChange = (
    selectedBranches: { _id: string; name: string }[]
  ) => {
    const validBranches = selectedBranches.filter(
      (branch) => branch._id && branch.name
    );
    setCustomer((prevCustomer) => ({
      ...prevCustomer,
      branch: validBranches,
    }));
  };

  const {
    formState: {},
  } = useForm<AddCustomerFormValues>({
    resolver: zodResolver(AddCustomerSchema),
    defaultValues: {
      contactNo: '',
      title: '',
      firstName: '',
      lastName: '',
      country: '',
      email: '',
    },
  });

  const handleCountryChange = (selectCountry: any) => {
    if (isViewMode) return;

    setCustomer((prevCustomer) => ({
      ...prevCustomer,
      country: selectCountry,
    }));

    setError((prev) => ({ ...prev, country: '' }));
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (isViewMode) return;
    setCustomer({
      ...customer,
      [e.target.id]: e.target.value,
    });
    setError((prev) => ({ ...prev, [e.target.id]: '' }));
  };

  const handlePhoneNumberChange = (value: string) => {
    if (isViewMode) return;
    setCustomer({
      ...customer,
      contactNo: value,
    });
    setError((prev) => ({ ...prev, contactNo: '' }));
  };

  const validateCustomer = (payload: unknown) => {
    console.log('Validating Customer Payload:', payload);
    const result = AddCustomerSchema.safeParse(payload);
    if (!result.success) {
      const newErrors = result.error.errors.reduce((acc, curr) => {
        acc[curr.path[0]] = curr.message;
        console.log('Validation Error:', acc);
        return acc;
      }, {} as { [key: string]: string });
      setError(newErrors);
      console.log('Errors found:', newErrors);
      return false;
    }

    setError({});
    console.log('Validation succeeded.');
    return true;
  };

  
  const handleSaveClick = async () => {
    try {
      // Transform branch data (assuming customer.branch is an array similar to menuItem.branch)
      let transformedBranchId: string[] = [];

      if (Array.isArray(customer.branch)) {
        transformedBranchId = customer.branch.map((branch) => branch._id); // Extract _id from branch array
      }

      const payload = {
        ...customer,
        contactNo: String(customer.contactNo), // Ensure contactNo is a string
        email: customer.email,
        title: customer.title,
        firstName: customer.firstName,
        lastName: customer.lastName,
        country: customer.country,
        branchId: transformedBranchId, // Add the transformed branchId array
      };

      console.log('Customer Payload to send:', payload);

      if (!validateCustomer(payload)) return;
      

      let response;
      if (isEditMode && id) {
        console.log('Updating Customer:', payload);
        response = await updateCustomer(id, payload as any);
      } else {
        console.log('Adding new Customer:', payload);
        response = await addCustomer(payload as any);
        setCustomer(initialCustomerState);
      }

      console.log('Response:', response);

      if (fetchCustomers) {
        console.log('Calling fetchCustomers...');
        fetchCustomers();
      } else {
        console.error('fetchCustomers is not defined');
      }

      if (onClose) {
        onClose();
      }

      navigate('/customer-management');
    } catch (error: any) {
      if (axios.isAxiosError(error)) {
        if (error.response) {
          console.error('Error Response:', error.response);
          console.error('Error Data:', error.response.data);
          setError(error.response.data.message);
        } else {
          console.error('Axios Error without response:', error.message);
        }
      } else {
        console.error('An unexpected error occurred:', error);
      }
    }
  };
 
  return (
    <div className="flex flex-col space-y-4 md:px-3 ">
      <Breadcrumbs
        items={[
          { label: 'Customer Management', href: '/customer-management' },
          {
            label: isEditMode ? 'Edit' : isViewMode ? 'View' : 'Add',
            href: '',
          },
        ]}
      />

      <div className="flex flex-col mt-5 lg:h-[75vh]">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          <div className="flex flex-col space-y-2">
            {isViewMode ? (
              <InputField2
                id="branch"
                label="Branch"
                value={
                  customer.branch && customer.branch.length > 0
                    ? customer.branch.map((branch) => branch.name).join(', ') // Display multiple branches as comma-separated values
                    : 'No branch selected'
                }
                onChange={() => {}} // No change handling in view mode
                disabled={true} // Disable input for view mode
                placeholder="Branch"
                error={error.branch}
              />
            ) : (
              <MultiSelectDropdown
                label="Branch"
                options={branches.map((branch) => ({
                  _id: branch._id,
                  name: branch.name,
                }))}
                selectedValues={customer.branch} // Pass the selected branches to the dropdown
                onValueChange={handleBranchChange} // Use handleBranchChange to update the state
                placeholder="Select Branches"
                error={error.branch}
              />
            )}
          </div>
          

          {/* Title Dropdown */}
          <SearchableDropdown
            label="Title"
            options={title}
            selectedValue={customer.title}
            onValueChange={handleTitleChange}
            placeholder="Select title"
            disabled={isViewMode}
            error={error.title}
          />

          {/* First Name Field */}
          <div className="flex flex-col w-full space-y-1">
            <InputField2
              id="firstName"
              label="First Name"
              value={customer.firstName}
              onChange={handleInputChange}
              disabled={isViewMode}
              placeholder="Enter your First Name"
              error={error.firstName}
            />
          </div>

          {/* Last Name Field */}
          <div className="flex flex-col w-full space-y-1">
            <InputField2
              id="lastName"
              label="Last Name"
              value={customer.lastName}
              onChange={handleInputChange}
              disabled={isViewMode}
              placeholder="Enter your Last Name"
              error={error.lastName}
            />
          </div>

          {/* Contact Number Field */}
          <div className="flex flex-col w-full space-y-1 ">
            <PhoneNumberFiled
              id="contactNo"
              label="Contact No"
              value={customer.contactNo}
              onChange={handlePhoneNumberChange}
              disabled={isViewMode}
              placeholder="Enter your Contact Number"
              error={error.contactNo}
            />
          </div>

          {/* Email Field */}
          <div className="flex flex-col w-full space-y-1">
            <InputField2
              id="email"
              label="Email"
              value={customer.email}
              onChange={handleInputChange}
              disabled={isViewMode}
              placeholder="Enter your Email"
              error={error.email}
            />
          </div>

          {/* Country Dropdown */}
          <SearchableDropdown
            label="Country"
            options={country}
            selectedValue={customer.country}
            onValueChange={handleCountryChange}
            placeholder="Select your country"
            disabled={isViewMode}
            error={error.country}
          />
        </div>

        <div className="flex justify-end mt-3 lg:mt-20">
          <div className="flex flex-row items-center space-x-2">
            <CustomButton
              name="back"
              color="[#111827]"
              onClick={() => navigate(-1)}
            />
            {!isViewMode && (
              <CustomButton
                name={isEditMode ? 'Update' : 'Save'}
                color="[#C3375F]"
                onClick={handleSaveClick}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerPage;
