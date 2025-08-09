'use client'

import { useState, useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useRouter } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import { useVehicleStore } from '@/lib/store'

interface VehicleType {
  id: number
  title: string
  usages: Usage[]
}

interface Usage {
  id: number
  title: string
}

export default function VehicleSelectionPage() {
  const router = useRouter()
  const { vehicleType, usage, setVehicleType, setUsage } = useVehicleStore()
  const [vehicleTypes, setVehicleTypes] = useState<VehicleType[]>([])
  const [selectedVehicleType, setSelectedVehicleType] = useState<VehicleType | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Mock API call - in real app, this would be an actual API call
    const mockVehicleTypes: VehicleType[] = [
      {"id":1,"title":"سواری","usages":[{"id":1,"title":"شخصی"},{"id":4,"title":"تاکسی درون شهری"},{"id":5,"title":"تاکسی برون شهری"},{"id":6,"title":"تاکسی اینترنتی یا آژانس"}]},
      {"id":2,"title":"وانت","usages":[{"id":2,"title":"بارکش"},{"id":3,"title":"تاکسی بار"},{"id":7,"title":"جرثقیل"},{"id":8,"title":"یخچالدار"}]},
      {"id":3,"title":"استیشن","usages":[{"id":1,"title":"شخصی"},{"id":4,"title":"تاکسی درون شهری"},{"id":5,"title":"تاکسی برون شهری"},{"id":6,"title":"تاکسی اینترنتی یا آژانس"}]},
      {"id":6,"title":"موتور سیکلت","usages":[{"id":1,"title":"شخصی"}]},
      {"id":7,"title":"ون","usages":[{"id":10,"title":"مسافربری"}]},
      {"id":8,"title":"کامیون","usages":[{"id":2,"title":"بارکش"},{"id":3,"title":"تاکسی بار"},{"id":7,"title":"جرثقیل"},{"id":8,"title":"یخچالدار"}]},
      {"id":9,"title":"کامیونت","usages":[{"id":2,"title":"بارکش"},{"id":3,"title":"تاکسی بار"},{"id":7,"title":"جرثقیل"},{"id":8,"title":"یخچالدار"}]},
      {"id":10,"title":"اتوبوس","usages":[{"id":9,"title":"عمومی شهری"},{"id":10,"title":"مسافربری"}]},
      {"id":11,"title":"مینی بوس","usages":[{"id":9,"title":"عمومی شهری"},{"id":10,"title":"مسافربری"}]},
      {"id":12,"title":"ماشین آلات","usages":[{"id":1,"title":"شخصی"}]}
    ]
    
    setTimeout(() => {
      setVehicleTypes(mockVehicleTypes)
      setIsLoading(false)
    }, 500)
  }, [])

  const handleVehicleTypeChange = (value: string) => {
    const selected = vehicleTypes.find(v => v.id.toString() === value)
    setSelectedVehicleType(selected || null)
    setVehicleType(selected?.title || '')
    setUsage('') // Reset usage when vehicle type changes
  }

  const handleUsageChange = (value: string) => {
    const selectedUsage = selectedVehicleType?.usages.find(u => u.id.toString() === value)
    setUsage(selectedUsage?.title || '')
  }

  const canProceed = vehicleType && usage

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p>در حال بارگذاری...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">انتخاب خودرو</h1>
          <p className="text-gray-600">نوع و کاربری خودرو خود را انتخاب کنید</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>مشخصات خودرو</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium">نوع خودرو *</label>
              <Select onValueChange={handleVehicleTypeChange}>
                <SelectTrigger>
                  <SelectValue placeholder="نوع خودرو را انتخاب کنید" />
                </SelectTrigger>
                <SelectContent>
                  {vehicleTypes.map((vehicle) => (
                    <SelectItem key={vehicle.id} value={vehicle.id.toString()}>
                      {vehicle.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {selectedVehicleType && (
              <div className="space-y-2">
                <label className="text-sm font-medium">کاربری خودرو *</label>
                <Select onValueChange={handleUsageChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="کاربری خودرو را انتخاب کنید" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectedVehicleType.usages.map((usage) => (
                      <SelectItem key={usage.id} value={usage.id.toString()}>
                        {usage.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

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
                onClick={() => router.push('/company-selection')}
                disabled={!canProceed}
                className="flex-1"
              >
                مرحله بعد
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
