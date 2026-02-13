import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import HotelImg from "../assets/images/hotel.png";
import { useAuthStore } from "@/store/authStore";
import {
  ForgotPasswordFormSchema,
  ForgotPasswordFormValues,
} from "@/validations/auth.validation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
//import { FormError } from "../components/FormError";
import CustomLabel from "@/components/customComponents/CustomLabel";
import InputField from "@/components/customComponents/InputField";
import { requestPasswordReset } from "@/api/authService";

const ForgetPassword: React.FC = () => {
  const navigate = useNavigate();
  const { setUser } = useAuthStore();
  const [, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(ForgotPasswordFormSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (values: ForgotPasswordFormValues) => {
    try {
      const data = await requestPasswordReset(values.email);
      localStorage.setItem("userInfo", JSON.stringify(data));
      setUser(data.user);
      console.log(data);
      navigate("/login");
    } catch (error: any) {
      if (error.response) {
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
    <div className="w-full h-screen lg:grid lg:grid-cols-2 mx-auto max-w-[1920px]">
      <div className="hidden lg:block">
        <img src={HotelImg} alt="Image" className="object-cover h-screen" />
      </div>
      <div className="flex items-center justify-center py-12">
        <div className="grid gap-5 mx-auto lg:gap-6 xl:gap-10">
          <div className="grid justify-start ">
            <p className="text-xl font-medium md:text-3xl xl:text-[40px] font-inter text-[#1E1E1E]">
              Welcome
            </p>
            <div className="flex items-end text-3xl font-bold md:text-5xl xl:text-[76px] font-interBold text-[#1E1E1E]">
              Calm Restaurant
              <div className="w-1 h-1 mb-2 rounded-full md:h-2 md:w-2 md:mb-2 xl:h-3 xl:w-3 xl:mb-2 bg-[#D11648]"></div>
            </div>
          </div>
          <form
            className="flex flex-col space-y-8"
            onSubmit={handleSubmit(onSubmit)}
          >
            <div className="flex flex-col space-y-1">
              <p className="text-xl text-black font-interSemibold xl:text-[30px]">
                Forgot your password?
              </p>
              <p className="text-black font-inter font-medium">
                Enter your email and we will help you reset your password.
              </p>
            </div>
            <div className="flex flex-col space-y-1">
              <CustomLabel htmlFor="email" name="email" color="#1E1E1E"/>
              <InputField
                id="email"
                type="email"
                placeholder="Enter your email"
                register={register}
                required={true}
                borderColor="customGray2"
              />
              {errors.email && (
                <span className="text-customRed">{errors.email.message}</span>
              )}
              {/* {error && (
                <div className="mb-2">
                  <FormError message={error} />
                </div>
              )} */}
            </div>
            <div className="flex flex-col space-y-3">
              <Button type="submit" className="bg-[#C3375F] text-white">
                Reset Password
              </Button>
              <div className="flex gap-1 font-medium text-sm md::text-[16px]">
                <p className="font-inter text-customGray2">
                  Remember your password?
                </p>
                <Link
                  to="/login"
                  className="inline-block mr-auto text-sm underline text-[#C3375F] underline-offset-4 font-inter "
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

export default ForgetPassword;
