import CustomLabel from '@/components/customComponents/CustomLabel';
import InputField from '@/components/customComponents/InputField';
import { useAuthStore } from '@/store/authStore';
import {
  LoginFormSchema,
  LoginFormValues,
} from '@/validations/auth.validation';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff } from 'lucide-react';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import HotelImg from '../assets/images/hotel.png';
//import { FormError } from '../components/FormError';
import { Button } from '../components/ui/button';
import { Checkbox } from '../components/ui/checkbox';
import { Label } from '../components/ui/label';
import { login } from '@/api/authService';
import { UserBranch } from '@/types';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { setUser } = useAuthStore();
 // const [error, setError] = useState('');
 const [, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(LoginFormSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  // const onSubmit = async (values: LoginFormValues) => {
  //   try {
  //     console.log(values, 'values')
  //     const data = await login(values);
  //     localStorage.setItem('userInfo', JSON.stringify(data));
  //     setUser(data.data.user);
  //     navigate('/dashboard');
  //   } catch (error: any) {
  //     if (error.response) {
  //       console.log(error.response.data.message);
  //       setError(error.response.data.message);
  //       setTimeout(() => {
  //         setError('');
  //       }, 5000);
  //     } else if (error.request) {
  //       console.log('No response received from the server.');
  //     } else {
  //       console.log('Error while setting up the request:', error.message);
  //     }
  //   }
  // };

  const onSubmit = async (values: LoginFormValues) => {
    try {
      console.log(values, 'values');
      const data = await login(values);

      localStorage.setItem('userInfo', JSON.stringify(data));
      setUser(data.data.user);

      const branches = data.data.branches; 
      sessionStorage.setItem('branches', JSON.stringify(branches));

      const branchData = data.data.user.branchId.map((branch: UserBranch)=> ({
        _id: branch._id,
        name: branch.branchName,
      }));
  
      sessionStorage.setItem('branchData', JSON.stringify(branchData)); // Store as an array of objects

      const currentTenant = data.data.user.currentTenant; // Extract currentTenant
      sessionStorage.setItem('currentTenant', currentTenant); // Store it in session storage
      navigate('/dashboard');
    } catch (error: any) {
      if (error.response) {
        console.log('errormessage:', error.response.data.message);
        setError(error.response.data.message);
        setTimeout(() => {
          setError("");
        }, 5000);
      } else if (error.request) {
        console.log("No response received from the server.");
      } else {
        console.log("Error while setting up the request:", error.message);
      }
    }
  };
  

  return (
    <div className="w-full lg:grid  lg:grid-cols-2 h-screen] max-w-[1920px] mx-auto">
      <div className="hidden lg:block">
        <img src={HotelImg} alt="Image" className="h-screen " />
      </div>
      <div className="flex items-center justify-center py-12">
        <div className="grid gap-5 mx-auto md:gap-10">
          <div className="grid justify-start space-y-3">
            <p className="text-xl font-medium md:text-3xl xl:text-[46px] font-inter text-[#1E1E1E]">
              Welcome
            </p>
            <div className="flex items-end text-3xl font-bold md:text-5xl xl:text-[76px] font-interBold text-[#1E1E1E]">
              Calm Restaurant
              <div className="w-1 h-1 mb-2 rounded-full md:h-2 md:w-2 md:mb-2 xl:h-3 xl:w-3 xl:mb-2 bg-[#D11648]"></div>
            </div>
          </div>

          <form
            className="flex flex-col space-y-6"
            onSubmit={handleSubmit(onSubmit)}
          >
            <div className="flex flex-col w-full space-y-1">
              <CustomLabel name="Email" htmlFor="email" color="#1E1E1E" />
              <InputField
                id="email"
                type="email"
                placeholder="Enter your email"
                borderColor="customGray2"
                required={true}
                register={register}
              />
              {/* <Input
                className='w-full border border-solid border-[#5B5B5B] text-black placeholder:text-[#5B5B5B]'
                id="email"
                type="email"
                placeholder="Enter your email"
                {...register('email')}
              /> */}
              {errors.email && (
                <span className="text-customRed">{errors.email.message}</span>
              )}
            </div>
            <div className="flex flex-col space-y-2">
              <div className="flex flex-col w-full space-y-1">
                <CustomLabel name="Password" htmlFor="password" />
                <div className="relative">
                  <InputField
                    id="password"
                    borderColor="customGray2"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    required={true}
                    register={register}
                  />
                  <button
                    type="button"
                    className="absolute transform -translate-y-1/2 right-3 top-1/2"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <Eye className="text-secondary" />
                    ) : (
                      <EyeOff className="text-secondary" />
                    )}
                  </button>
                </div>
              </div>
              <div className="flex flex-row items-center">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    className="border-black"
                    id="remember"
                    // checked={remember}
                    // onChange={(e) => setRemember(e.target.checked)}
                  />
                  <Label
                    className="text-xs capitalize font-interMedium "
                    htmlFor="remember"
                  >
                    Remember me
                  </Label>
                </div>

                <Link
                  to="/forget-password"
                  className="inline-block ml-auto text-xs text-black md:text-xs font-interMedium"
                >
                  Forgot Password ?
                </Link>

                {/* {error && (
                  <div className="mb-2">
                    <FormError message={error} />
                  </div>
                )} */}
              </div>
            </div>
            <Button type="submit" className="w-full font-inter font-semibold text-[14px] rounded-lg bg-[#C3375F] text-[#FFFFFF]">
              Login
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;

