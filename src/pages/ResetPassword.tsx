import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Button } from '../components/ui/button';
import HotelImg from '../assets/images/hotel.png';
import { useAuthStore } from '@/store/authStore';
import {
    EnterNewPasswordFormSchema,
    EnterNewPasswordFormValues,
} from '@/validations/auth.validation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FormError } from '../components/FormError';
import CustomLabel from '@/components/customComponents/CustomLabel';
import InputField from '@/components/customComponents/InputField';
import { resetPassword } from '@/api/authService';
import { Eye, EyeOff } from 'lucide-react';

const ResetPassword: React.FC = () => {
    const navigate = useNavigate();
    const { setUser } = useAuthStore();
    const { token } = useParams<{ token: string }>(); // Capture the token from the URL
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<EnterNewPasswordFormValues>({
        resolver: zodResolver(EnterNewPasswordFormSchema),
        defaultValues: {
            newPassword: '',
        },
    });

    const onSubmit = async (values: EnterNewPasswordFormValues) => {
        try {
            const data = await resetPassword(token as string, values.newPassword); // Call the API service
            localStorage.setItem('userInfo', JSON.stringify(data));
            setUser(data.user);
            navigate('/login');
        } catch (error: any) {
            if (error.response) {
                setError(error.response.data.message);
                setTimeout(() => {
                    setError('');
                }, 5000);
            } else if (error.request) {
                console.log('No response received from the server.');
            } else {
                console.log('Error while setting up the request:', error.message);
            }
        }
    };


    useEffect(() => {
        if (!token) {
            setError('Token not found');
            //  navigate('/login'); // Redirect to login if token is missing
        }
    }, [token, navigate]);

    return (
        <div className="w-full h-screen lg:grid lg:grid-cols-2">
            <div className="hidden lg:block">
                <img
                    src={HotelImg}
                    alt="Image"
                    className="object-cover h-screen"
                />
            </div>
            <div className="flex items-center justify-center py-12">
                <div className="grid gap-5 mx-auto lg:gap-6 xl:gap-10">
                    <div className="grid justify-start">
                        <p className="text-xl font-medium md:text-3xl xl:text-5xl font-inter">Welcome</p>
                        <div className="flex items-end text-3xl font-bold md:text-5xl xl:text-7xl font-interBold">
                            Calm Hotel
                            <div className="w-1 h-1 mb-2 rounded-full md:h-2 md:w-2 md:mb-2 xl:h-3 xl:w-3 xl:mb-3 bg-customRed"></div>
                        </div>
                    </div>
                    <form className="flex flex-col space-y-8" onSubmit={handleSubmit(onSubmit)}>
                        <div className="flex flex-col space-y-1">
                            <p className="text-lg text-black font-interSemibold xl:text-xl">Enter your new password</p>
                        </div>
                        <div className="flex flex-col space-y-1">
                            <CustomLabel htmlFor="newPassword" name="New Password" />
                            <div className='relative'>
                                <InputField
                                    id="newPassword"
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="Enter your new password"
                                    register={register}
                                    required={true}
                                    borderColor="customGray2"
                                />
                                <button
                                    type='button'
                                    className='absolute transform -translate-y-1/2 right-3 top-1/2'
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? (
                                        <Eye className='text-secondary' />
                                    ) : (
                                        <EyeOff className='text-secondary' />
                                    )}
                                </button>

                                {errors.newPassword && (
                                    <span className="text-customRed">{errors.newPassword.message}</span>
                                )}
                                {error && (
                                    <div className="mb-2">
                                        <FormError message={error} />
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="flex flex-col space-y-3">
                            <Button type="submit" className="">
                                Reset Password
                            </Button>
                            <div className="flex gap-1 font-medium text-sm md:text-[16px]">
                                <p className="font-inter text-customGray2">Remember your password?</p>
                                <Link
                                    to="/login"
                                    className="inline-block mr-auto text-sm underline text-customRed underline-offset-4 font-inter"
                                >
                                    Login
                                </Link>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ResetPassword;
