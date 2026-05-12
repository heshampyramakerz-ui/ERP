'use client'

import { useEffect, useState } from 'react'
import { Purchase } from '@/lib/notion'

export default function PurchaseReport() {
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [merchant, setMerchant] = useState('')
  const [records, setRecords] = useState<Purchase[]>([])
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'error'; text: string } | null>(null)

  const fetchRecords = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (startDate) params.append('startDate', startDate)
      if (endDate) params.append('endDate', endDate)
      if (merchant) params.append('merchant', merchant)

      const response = await fetch(`/api/purchases?${params.toString()}`)
      const data = await response.json()
      setRecords(data)
    } catch (error) {
      setMessage({ type: 'error', text: 'فشل تحميل البيانات' })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRecords()
  }, [])

  const handleFilterChange = () => {
    fetchRecords()
  }

  const totalExpense = records.reduce((sum, r) => sum + r.total, 0)

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">تقرير المشتريات</h1>

        {message && (
          <div className={`mb-6 p-4 rounded-lg bg-red-100 text-red-700`}>
            {message.text}
          </div>
        )}

        {/* الفلاتر */}
        <div className="no-print grid grid-cols-1 md:grid-cols-4 gap-4 mb-8 bg-gray-50 p-6 rounded-lg">
          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">من تاريخ</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => {
                setStartDate(e.target.value)
                handleFilterChange()
              }}
              className="input"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">إلى تاريخ</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => {
                setEndDate(e.target.value)
                handleFilterChange()
              }}
              className="input"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">اسم التاجر</label>
            <input
              type="text"
              value={merchant}
              onChange={(e) => {
                setMerchant(e.target.value)
                handleFilterChange()
              }}
              placeholder="ابحث عن تاجر"
              className="input"
            />
          </div>
          <div className="flex items-end no-print">
            <button
              onClick={handlePrint}
              className="btn btn-secondary w-full"
            >
              🖨️ طباعة
            </button>
          </div>
        </div>

        {/* الجدول */}
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>التاريخ</th>
                <th>المورد</th>
                <th>اسم التاجر</th>
                <th>قيمة العهدة</th>
                <th>المشتريات</th>
                <th>رقم الفاتورة</th>
                <th>الإجمالي</th>
                <th>المصروف</th>
                <th>المتبقي</th>
                <th>الحالة</th>
              </tr>
            </thead>
            <tbody>
              {records.length > 0 ? (
                records.map((record) => (
                  <tr key={record.id}>
                    <td>{new Date(record.date).toLocaleDateString('ar-EG')}</td>
                    <td>{record.provider}</td>
                    <td>{record.merchantName}</td>
                    <td>{record.custodyValue.toFixed(2)}</td>
                    <td className="text-sm">{record.purchaseItems.substring(0, 50)}...</td>
                    <td>{record.invoiceNumber}</td>
                    <td>{record.total.toFixed(2)}</td>
                    <td>{record.spent.toFixed(2)}</td>
                    <td className="font-bold">{record.remaining.toFixed(2)}</td>
                    <td>
                      <span
                        className={`px-2 py-1 rounded text-sm font-semibold ${
                          record.status === 'Open'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-green-100 text-green-800'
                        }`}
                      >
                        {record.status === 'Open' ? 'مفتوح' : 'مقفول'}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={10} className="text-center text-gray-500 py-8">
                    لا توجد سجلات
                  </td>
                </tr>
              )}
            </tbody>
            <tfoot>
              <tr className="font-bold bg-gray-100">
                <td colSpan={6} className="text-left">إجمالي الإنفاق</td>
                <td>{totalExpense.toFixed(2)}</td>
                <td colSpan={3}></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  )
}
