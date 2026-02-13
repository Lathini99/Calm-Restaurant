import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import HotelImg from "../assets/images/hotel.png";
import { useAuthStore } from "@/store/authStore";
import {
  ChangePasswordFormSchema,
  ChangePasswordFormValues,
} from "@/validations/auth.validation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormError } from "../components/FormError";
import { Eye, EyeOff } from "lucide-react";
import { changePasswordForNewUser } from "@/api/authService";
import InputField from "@/components/customComponents/InputField";
import CustomLabel from "@/components/customComponents/CustomLabel";

const FirstLogin: React.FC = () => {
  const navigate = useNavigate();
  const { setUser } = useAuthStore();
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(ChangePasswordFormSchema),
    defaultValues: {
      email: "",
      currentPassword: "",
      newPassword: "",
    },
  });

  const onSubmit = async (values: ChangePasswordFormValues) => {
    try {
      const data = await changePasswordForNewUser(values);
      localStorage.setItem("userInfo", JSON.stringify(data));
      setUser(data.user);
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
        <div className="grid gap-5 mx-auto md:gap-10">
          <div className="grid justify-start ">
            <p className="text-xl font-medium md:text-3xl xl:text-5xl">
              Welcome
            </p>
            <div className="flex items-end text-3xl font-bold md:text-5xl xl:text-7xl">
              Calm Restaurant
              <div className="w-1 h-1 mb-2 rounded-full md:h-2 md:w-2 md:mb-2 xl:h-3 xl:w-3 xl:mb-2 bg-customRed"></div>
            </div>
          </div>
          <form
            className="flex justify-center lg:justify-start"
            onSubmit={handleSubmit(onSubmit)}
          >
            <div className="flex flex-col gap-4 md:grid">
              <div className="grid gap-2 md:w-[300px] lg:w-[485px]">
                <div className="flex flex-col space-y-2">
                  <CustomLabel name="Email" htmlFor="email" />
                  <InputField
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    borderColor="customGray2"
                    required={true}
                    register={register}
                  />
                  {errors.email && (
                    <span className="text-customRed">
                      {errors.email.message}
                    </span>
                  )}
                </div>
              </div>
              <div className="grid gap-3 pb-5 lg:pb-10">
                <div className="flex flex-col space-y-2">
                  <CustomLabel name="Old Password" htmlFor="oldpassword" />
                  <div className="relative">
                    <InputField
                      id="currentPassword"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your old password"
                      borderColor="customGray2"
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
                    {errors.currentPassword && (
                      <span className="text-customRed">
                        {errors.currentPassword.message}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col space-y-2">
                  <CustomLabel name="New Password" htmlFor="newpassword" />

                  <div className="relative">
                    <InputField
                      id="newPassword"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your new password"
                      borderColor="customGray2"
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
              <Button type="submit" className="w-full rounded-lg bg-[#C3375F]">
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
