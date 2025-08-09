import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface User {
  firstName: string
  lastName: string
  mobile: string
}

interface UserStore {
  user: User | null
  setUser: (user: User) => void
}

interface VehicleStore {
  vehicleType: string
  usage: string
  setVehicleType: (type: string) => void
  setUsage: (usage: string) => void
}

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

interface InsuranceStore {
  selectedCompany: InsuranceCompany | null
  setSelectedCompany: (company: InsuranceCompany) => void
}

interface DiscountStore {
  thirdDiscount: string
  driverDiscount: string
  setThirdDiscount: (discount: string) => void
  setDriverDiscount: (discount: string) => void
}

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      user: null,
      setUser: (user) => set({ user }),
    }),
    {
      name: 'user-storage',
    }
  )
)

export const useVehicleStore = create<VehicleStore>()(
  persist(
    (set) => ({
      vehicleType: '',
      usage: '',
      setVehicleType: (vehicleType) => set({ vehicleType }),
      setUsage: (usage) => set({ usage }),
    }),
    {
      name: 'vehicle-storage',
    }
  )
)

export const useInsuranceStore = create<InsuranceStore>()(
  persist(
    (set) => ({
      selectedCompany: null,
      setSelectedCompany: (selectedCompany) => set({ selectedCompany }),
    }),
    {
      name: 'insurance-storage',
    }
  )
)

export const useDiscountStore = create<DiscountStore>()(
  persist(
    (set) => ({
      thirdDiscount: '',
      driverDiscount: '',
      setThirdDiscount: (thirdDiscount) => set({ thirdDiscount }),
      setDriverDiscount: (driverDiscount) => set({ driverDiscount }),
    }),
    {
      name: 'discount-storage',
    }
  )
)
