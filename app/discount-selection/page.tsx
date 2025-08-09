'use client'

import { useState, useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useRouter } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import { useDiscountStore, useUserStore, useVehicleStore, useInsuranceStore } from '@/lib/store'

interface Discount {
  id: number
  title: string
}

export default function DiscountSelectionPage() {
  const router = useRouter()
  const user = useUserStore((state) => state.user)
  const { vehicleType, usage } = useVehicleStore()
  const { selectedCompany } = useInsuranceStore()
  const { thirdDiscount, driverDiscount, setThirdDiscount, setDriverDiscount } = useDiscountStore()
  
  const [discounts, setDiscounts] = useState<Discount[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [showSummary, setShowSummary] = useState(false)

  useEffect(() => {
    // Mock API call
    const mockDiscounts: Discount[] = [
      {"id":1,"title":"صفر درصد"},
      {"id":2,"title":"5 درصد"},
      {"id":3,"title":"10 درصد"},
      {"id":4,"title":"15 درصد"},
      {"id":5,"title":"20 درصد"},
      {"id":6,"title":"25 درصد"},
      {"id":7,"title":"30 درصد"},
      {"id":8,"title":"35 درصد"},
      {"id":9,"title":"40 درصد"},
      {"id":10,"title":"45 درصد"},
      {"id":11,"title":"50 درصد"},
      {"id":12,"title":"55 درصد"},
      {"id":13,"title":"60 درصد"},
      {"id":14,"title":"65 درصد"},
      {"id":15,"title":"70 درصد"}
    ]

    setTimeout(() => {
      setDiscounts(mockDiscounts)
      setIsLoading(false)
    }, 500)
  }, [])

  const handleThirdDiscountChange = (value: string) => {
    const selected = discounts.find(d => d.id.toString() === value)
    setThirdDiscount(selected?.title || '')
  }

  const handleDriverDiscountChange = (value: string) => {
    const selected = discounts.find(d => d.id.toString() === value)
    setDriverDiscount(selected?.title || '')
  }

  const handleInquiry = () => {
    setShowSummary(true)
  }

  const canProceed = thirdDiscount && driverDiscount

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p>در حال بارگذاری تخفیف‌ها...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">انتخاب تخفیف</h1>
          <p className="text-gray-600">میزان تخفیف خود را انتخاب کنید</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>تخفیفات</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium">تخفیف شخص ثالث *</label>
              <Select onValueChange={handleThirdDiscountChange}>
                <SelectTrigger>
                  <SelectValue placeholder="تخفیف شخص ثالث را انتخاب کنید" />
                </SelectTrigger>
                <SelectContent>
                  {discounts.map((discount) => (
                    <SelectItem key={discount.id} value={discount.id.toString()}>
                      {discount.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">تخفیف حوادث راننده *</label>
              <Select onValueChange={handleDriverDiscountChange}>
                <SelectTrigger>
                  <SelectValue placeholder="تخفیف حوادث راننده را انتخاب کنید" />
                </SelectTrigger>
                <SelectContent>
                  {discounts.map((discount) => (
                    <SelectItem key={discount.id} value={discount.id.toString()}>
                      {discount.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-4 pt-4">
              <Button
                variant="outline"
                onClick={() => router.back()}
                className="flex items-center gap-2"
              >
                <ArrowRight className="w-4 h-4" />
                بازگشت
              </Button>
              
              <Button
                onClick={handleInquiry}
                disabled={!canProceed}
                className="flex-1"
              >
                استعلام
              </Button>
            </div>
          </CardContent>
        </Card>

        <Dialog open={showSummary} onOpenChange={setShowSummary}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>خلاصه اطلاعات</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                <h3 className="font-semibold">اطلاعات کاربر</h3>
                <p><span className="font-medium">نام:</span> {user?.firstName} {user?.lastName}</p>
                <p><span className="font-medium">موبایل:</span> {user?.mobile}</p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                <h3 className="font-semibold">اطلاعات خودرو</h3>
                <p><span className="font-medium">نوع:</span> {vehicleType}</p>
                <p><span className="font-medium">کاربری:</span> {usage}</p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                <h3 className="font-semibold">شرکت بیمه</h3>
                <p><span className="font-medium">نام:</span> {selectedCompany?.title}</p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                <h3 className="font-semibold">تخفیفات</h3>
                <p><span className="font-medium">تخفیف شخص ثالث:</span> {thirdDiscount}</p>
                <p><span className="font-medium">تخفیف حوادث راننده:</span> {driverDiscount}</p>
              </div>
              
              <Button 
                onClick={() => setShowSummary(false)}
                className="w-full"
              >
                تأیید
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
