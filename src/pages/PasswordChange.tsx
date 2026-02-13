import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { useAuthStore } from '@/store/authStore';
import {
    ChangePasswordFormSchema,
    ChangePasswordFormValues,
} from '@/validations/auth.validation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FormError } from '../components/FormError';
import { Eye, EyeOff } from 'lucide-react';
import { changePasswordForExsistingUser } from '@/api/authService';
import InputField from '@/components/customComponents/InputField';
import CustomLabel from '@/components/customComponents/CustomLabel';


const FirstLogin: React.FC = () => {
    const navigate = useNavigate();
    const { setUser } = useAuthStore();
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ChangePasswordFormValues>({
        resolver: zodResolver(ChangePasswordFormSchema),
        defaultValues: {
            email: '',
            currentPassword: '',
            newPassword: '',
        },
    });

    const onSubmit = async (values: ChangePasswordFormValues) => {
        try {
            const data = await changePasswordForExsistingUser(values);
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
    return (
        <div className="w-full ">
            <div className="flex items-center justify-center py-12">
                <div className="mx-auto grid gap-5 md:gap-10">
                    <div className='grid justify-start '>
                        <p className='text-xl font-medium'>Password Change</p>

                    </div>
                    <form className=' flex lg:justify-end justify-center' onSubmit={handleSubmit(onSubmit)}>
                        <div className="md:grid gap-4 flex flex-col">
                            <div className="grid gap-2 md:w-[300px] lg:w-[485px]">
                                <div className='flex flex-col space-y-2'>
                                    <CustomLabel name='Email' htmlFor='email' />
                                    <InputField
                                        id="email"
                                        type="email"
                                        placeholder="Enter your email"
                                        borderColor='customGray2'
                                        required={true}
                                        register={register}
                                    />
                                    {errors.email && (
                                        <span className="text-customRed">{errors.email.message}</span>
                                    )}
                                </div>
                            </div>
                            <div className="grid gap-3 pb-5 lg:pb-10">
                                <div className='flex flex-col space-y-2'>
                                    <CustomLabel name='Old Password' htmlFor='oldpassword' />
                                    <div className="relative">
                                        <InputField

                                            id="currentPassword"
                                            type={showPassword ? 'text' : 'password'}
                                            placeholder="Enter your old password"
                                            borderColor='customGray2'
                                            required={true}
                                            register={register}
                                        />
                                        <button
                                            type="button"
                                            className="absolute right-3 top-1/2 transform -translate-y-1/2"
                                            onClick={() => setShowPassword(!showPassword)}
                                        >
                                            {showPassword ? <Eye className='text-secondary' /> : < EyeOff className='text-secondary' />}
                                        </button>
                                        {errors.currentPassword && (
                                            <span className="text-customRed">
                                                {errors.currentPassword.message}
                                            </span>

                                        )}
                                    </div>
                                </div>

                                <div className='flex flex-col space-y-2'>
                                    <CustomLabel name='New Password' htmlFor='newpassword' />

                                    <div className="relative">
                                        <InputField

                                            id="newPassword"
                                            type={showPassword ? 'text' : 'password'}
                                            placeholder="Enter your new password"
                                            borderColor='customGray2'
                                            required={true}
                                            register={register}
                                        />
                                        <button
                                            type="button"
                                            className="absolute right-3 top-1/2 transform -translate-y-1/2"
                                            onClick={() => setShowPassword(!showPassword)}
                                        >
                                            {showPassword ? <Eye className='text-secondary' /> : <EyeOff className='text-secondary' />}
                                        </button>
                                    </div>
                                    {errors.newPassword && (
                                        <span className="text-customRed">
                                            {errors.newPassword.message}
                                        </span>

                                    )}



                                </div>
                            </div>
                            {error && (
                                <div className="mb-2">
                                    <FormError message={error} />
                                </div>
                            )}
                            <Button type="submit" className="w-full rounded-lg ">
                                Change Password
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default FirstLogin;
