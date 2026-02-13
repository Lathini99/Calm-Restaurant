import { ChangePasswordFormValues } from '@/validations/auth.validation';
import axiosInstance from '../lib/axiosAuth';
//import { toast } from 'react-toastify';

export const login = async (values: { email: string; password: string }) => {
  const { data } = await axiosInstance.post('/auth/login', values);
  return data;
};

export const resetPassword = async (token: string, newPassword: string) => {
  const response = await axiosInstance.post('/reset-password-forget', {
    token,
    password: newPassword,
  });
  return response.data;
};

export const changePasswordForNewUser = async (
  values: ChangePasswordFormValues
) => {
  const response = await axiosInstance.post(
    '/new-user-change-password',
    values
  );
  return response.data;
};

export const requestPasswordReset = async (email: string) => {
  const response = await axiosInstance.post('/request-password-reset', {
    email,
  });
  return response.data;
};

export const changePasswordForExsistingUser = async (
  values: ChangePasswordFormValues
) => {
  const response = await axiosInstance.post('/change-password', values);
  //toast.success(response.data.message);
  return response.data;
};
