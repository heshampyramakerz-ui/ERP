'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Sidebar() {
  const pathname = usePathname()

  const isActive = (path: string) => pathname === path

  const navItems = [
    { href: '/', label: 'الرئيسية', icon: '🏠' },
    { href: '/purchases', label: 'إضافة مشتريات', icon: '➕' },
    { href: '/custody', label: 'تقفيل العهدة', icon: '🔒' },
    { href: '/reports', label: 'التقارير', icon: '📊' },
  ]

  return (
    <aside className="w-64 bg-slate-900 text-white p-6 min-h-screen fixed right-0 top-0 shadow-lg">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">نظام المشتريات</h1>
        <p className="text-gray-400 text-sm mt-2">إدارة المشتريات والعهد</p>
      </div>

      <nav className="space-y-4">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              isActive(item.href)
                ? 'bg-blue-600 text-white'
                : 'text-gray-300 hover:bg-slate-800'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="absolute bottom-6 left-6 right-6 pt-6 border-t border-gray-700">
        <p className="text-gray-400 text-xs text-center">
          © 2024 نظام المشتريات
        </p>
      </div>
    </aside>
  )
}
