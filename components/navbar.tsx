"use client";

import { useUserStore } from "@/lib/store";
import { User } from "lucide-react";

export default function Navbar() {
  const user = useUserStore((state) => state.user);

  if (!user) return null;

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rtl-flex justify-between items-center h-16">
          <div className="rtl-flex items-center">
            <h1 className="text-xl font-bold text-gray-900">سامانه بیمه</h1>
          </div>

          <div className="rtl-flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-lg">
            <span className="text-sm font-medium text-gray-700">
              {user.firstName} {user.lastName}
            </span>
            <User className="w-4 h-4 text-gray-600" />
          </div>
        </div>
      </div>
    </nav>
  );
}
