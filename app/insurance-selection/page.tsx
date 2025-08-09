"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { Shield, Car } from "lucide-react";

export default function InsuranceSelectionPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            انتخاب نوع بیمه
          </h1>
          <p className="text-gray-600">نوع بیمه مورد نظر خود را انتخاب کنید</p>
        </div>

        <div className="rtl-grid md:grid-cols-2 gap-6">
          <Card className="cursor-pointer hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <div className="mx-auto w-16 h-16 bg-green-100 rounded-full rtl-flex items-center justify-center mb-4">
                <Shield className="w-8 h-8 text-green-600" />
              </div>
              <CardTitle className="text-xl">بیمه شخص ثالث</CardTitle>
              <CardDescription>بیمه اجباری خودرو</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 mb-4 text-center">
                پوشش خسارات وارده به اشخاص ثالث در تصادفات
              </p>
              <Button
                className="w-full"
                onClick={() => router.push("/vehicle-selection")}
              >
                انتخاب بیمه شخص ثالث
              </Button>
            </CardContent>
          </Card>

          <Card className="opacity-50 cursor-not-allowed">
            <CardHeader className="text-center">
              <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full rtl-flex items-center justify-center mb-4">
                <Car className="w-8 h-8 text-gray-400" />
              </div>
              <CardTitle className="text-xl text-gray-500">بیمه بدنه</CardTitle>
              <CardDescription>بیمه اختیاری خودرو</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-500 mb-4 text-center">
                پوشش خسارات وارده به خودروی شما
              </p>
              <Button className="w-full" disabled variant="secondary">
                غیرفعال
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
