"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/lib/store";

interface FormData {
  firstName: string;
  lastName: string;
  mobile: string;
  password: string;
}

export default function RegistrationPage() {
  const router = useRouter();
  const setUser = useUserStore((state) => state.setUser);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const validatePersianName = (value: string) => {
    const persianRegex = /^[\u0600-\u06FF\s]+$/;
    return persianRegex.test(value) || "نام باید فقط شامل حروف فارسی باشد";
  };

  const validateMobile = (value: string) => {
    const mobileRegex = /^09[0-9]{9}$/;
    return (
      mobileRegex.test(value) ||
      "شماره موبایل باید با فرمت صحیح وارد شود (09xxxxxxxxx)"
    );
  };

  const validatePassword = (value: string) => {
    const hasNumber = /\d/.test(value);
    const hasUpperCase = /[A-Z]/.test(value);
    const hasLowerCase = /[a-z]/.test(value);
    const isValidLength = value.length >= 4 && value.length <= 10;

    if (!isValidLength) {
      return "رمز عبور باید بین 4 تا 10 کاراکتر باشد";
    }
    if (!hasNumber) {
      return "رمز عبور باید حداقل یک عدد داشته باشد";
    }
    if (!hasUpperCase) {
      return "رمز عبور باید حداقل یک حرف بزرگ انگلیسی داشته باشد";
    }
    if (!hasLowerCase) {
      return "رمز عبور باید حداقل یک حرف کوچک انگلیسی داشته باشد";
    }
    return true;
  };

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);

    // Mock registration
    setTimeout(() => {
      setUser({
        firstName: data.firstName,
        lastName: data.lastName,
        mobile: data.mobile,
      });
      setIsLoading(false);
      router.push("/insurance-selection");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 rtl-flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-gray-900">
            ثبت نام
          </CardTitle>
          <CardDescription>اطلاعات خود را وارد کنید</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">نام *</Label>
              <Input
                id="firstName"
                {...register("firstName", {
                  required: "نام الزامی است",
                  validate: validatePersianName,
                })}
                className={errors.firstName ? "border-red-500" : ""}
                dir="rtl"
              />
              {errors.firstName && (
                <p className="text-sm text-red-500">
                  {errors.firstName.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="lastName">نام خانوادگی *</Label>
              <Input
                id="lastName"
                {...register("lastName", {
                  required: "نام خانوادگی الزامی است",
                  validate: validatePersianName,
                })}
                className={errors.lastName ? "border-red-500" : ""}
                dir="rtl"
              />
              {errors.lastName && (
                <p className="text-sm text-red-500">
                  {errors.lastName.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="mobile">شماره موبایل *</Label>
              <Input
                id="mobile"
                {...register("mobile", {
                  required: "شماره موبایل الزامی است",
                  validate: validateMobile,
                })}
                className={errors.mobile ? "border-red-500" : ""}
                placeholder="09123456789"
                dir="ltr"
              />
              {errors.mobile && (
                <p className="text-sm text-red-500">{errors.mobile.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">رمز عبور *</Label>
              <Input
                id="password"
                type="password"
                {...register("password", {
                  required: "رمز عبور الزامی است",
                  validate: validatePassword,
                })}
                className={errors.password ? "border-red-500" : ""}
                dir="ltr"
              />
              {errors.password && (
                <p className="text-sm text-red-500">
                  {errors.password.message}
                </p>
              )}
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "در حال ثبت نام..." : "ثبت نام"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
