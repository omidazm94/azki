'use client'

import { useState, useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useRouter } from 'next/navigation'
import { ArrowRight, Star, Building, Clock } from 'lucide-react'
import { useInsuranceStore } from '@/lib/store'

interface InsuranceCompany {
  id: number
  title: string
  satisfaction: number
  wealthLevel: number
  complaintResponseTime: number
  branchNumber: number
  enable: boolean
  available: boolean
  description: string
  icon: string
  onlineDamage: boolean
}

export default function CompanySelectionPage() {
  const router = useRouter()
  const { selectedCompany, setSelectedCompany } = useInsuranceStore()
  const [companies, setCompanies] = useState<InsuranceCompany[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Mock API call
    const mockCompanies: InsuranceCompany[] = [
      {
        "id": 1,
        "title": "البرز",
        "satisfaction": 19.0,
        "wealthLevel": 5.0,
        "complaintResponseTime": 11.0,
        "branchNumber": 68,
        "enable": true,
        "available": true,
        "description": "با خرید از شرکت بیمه البرز، از خدمات پرداخت خسارت آنلاین بیمیتو بهره‌مند شوید.",
        "icon": "https://bimito.com/file/public/HC/InsureCompany/1.png",
        "onlineDamage": true
      },
      {
        "id": 2,
        "title": "آرمان",
        "satisfaction": 16.0,
        "wealthLevel": 5.0,
        "complaintResponseTime": 33.0,
        "branchNumber": 35,
        "enable": false,
        "available": true,
        "description": "شرکت بیمه آرمان با سابقه طولانی در خدمات بیمه‌ای",
        "icon": "https://bimito.com/file/public/HC/InsureCompany/2.png",
        "onlineDamage": false
      }
    ]

    setTimeout(() => {
      setCompanies(mockCompanies)
      setIsLoading(false)
    }, 500)
  }, [])

  const handleCompanySelect = (company: InsuranceCompany) => {
    if (company.enable && company.available) {
      setSelectedCompany(company)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p>در حال بارگذاری شرکت‌های بیمه...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">انتخاب شرکت بیمه</h1>
          <p className="text-gray-600">شرکت بیمه مورد نظر خود را انتخاب کنید</p>
        </div>

        <div className="space-y-4 mb-8">
          {companies.map((company) => (
            <Card
              key={company.id}
              className={`cursor-pointer transition-all ${
                selectedCompany?.id === company.id
                  ? 'ring-2 ring-blue-500 bg-blue-50'
                  : company.enable && company.available
                  ? 'hover:shadow-lg'
                  : 'opacity-50 cursor-not-allowed'
              }`}
              onClick={() => handleCompanySelect(company)}
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center shadow-sm">
                    <Building className="w-8 h-8 text-blue-600" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-xl font-semibold">{company.title}</h3>
                      {company.onlineDamage && (
                        <Badge variant="secondary">پرداخت آنلاین خسارت</Badge>
                      )}
                      {!company.enable && (
                        <Badge variant="destructive">غیرفعال</Badge>
                      )}
                    </div>
                    
                    <p className="text-gray-600 mb-4">{company.description}</p>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Star className="w-4 h-4 text-yellow-500" />
                        <span>رضایت: {company.satisfaction}%</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Building className="w-4 h-4 text-blue-500" />
                        <span>{company.branchNumber} شعبه</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-green-500" />
                        <span>پاسخ: {company.complaintResponseTime} روز</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span>قدرت مالی: {company.wealthLevel}/5</span>
                      </div>
                    </div>
                  </div>
                  
                  {selectedCompany?.id === company.id && (
                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex gap-4">
          <Button
            variant="outline"
            onClick={() => router.back()}
            className="flex items-center gap-2"
          >
            <ArrowRight className="w-4 h-4" />
            بازگشت
          </Button>
          
          <Button
            onClick={() => router.push('/discount-selection')}
            disabled={!selectedCompany}
            className="flex-1"
          >
            مرحله بعد
          </Button>
        </div>
      </div>
    </div>
  )
}
