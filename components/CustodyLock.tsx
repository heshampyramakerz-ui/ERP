'use client'

import { useEffect, useState } from 'react'
import { Purchase } from '@/lib/notion'

interface CustodyStats {
  totalCustody: number
  totalSpent: number
  totalRemaining: number
  recordCount: number
}

const PROVIDERS = ['مورد1', 'مورد2', 'مورد3', 'مورد4']

export default function CustodyLock() {
  const [selectedProvider, setSelectedProvider] = useState('')
  const [records, setRecords] = useState<Purchase[]>([])
  const [selectedRecords, setSelectedRecords] = useState<Set<string>>(new Set())
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [stats, setStats] = useState<CustodyStats>({
    totalCustody: 0,
    totalSpent: 0,
    totalRemaining: 0,
    recordCount: 0,
  })

  const fetchRecords = async (provider: string) => {
    setLoading(true)
    try {
      const url = provider ? `/api/custody?provider=${provider}` : '/api/custody'
      const response = await fetch(url)
      const data = await response.json()
      setRecords(data)
      calculateStats(data)
      setSelectedRecords(new Set())
    } catch (error) {
      setMessage({ type: 'error', text: 'فشل تحميل السجلات' })
    } finally {
      setLoading(false)
    }
  }

  const calculateStats = (data: Purchase[]) => {
    const stats: CustodyStats = {
      totalCustody: 0,
      totalSpent: 0,
      totalRemaining: 0,
      recordCount: data.length,
    }

    data.forEach((record) => {
      stats.totalCustody += record.custodyValue
      stats.totalSpent += record.spent
      stats.totalRemaining += record.remaining
    })

    setStats(stats)
  }

  const handleProviderChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const provider = e.target.value
    setSelectedProvider(provider)
    if (provider) {
      fetchRecords(provider)
    }
  }

  const toggleRecord = (id: string) => {
    const updated = new Set(selectedRecords)
    if (updated.has(id)) {
      updated.delete(id)
    } else {
      updated.add(id)
    }
    setSelectedRecords(updated)
  }

  const toggleAllRecords = () => {
    if (selectedRecords.size === records.length) {
      setSelectedRecords(new Set())
    } else {
      setSelectedRecords(new Set(records.map((r) => r.id)))
    }
  }

  const handleCloseCustody = async () => {
    if (selectedRecords.size === 0) {
      setMessage({ type: 'error', text: 'اختر سجل واحد على الأقل' })
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/custody', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recordIds: Array.from(selectedRecords),
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to close custody')
      }

      setMessage({ type: 'success', text: 'تم تقفيل العهدة بنجاح' })
      await fetchRecords(selectedProvider)
    } catch (error) {
      setMessage({ type: 'error', text: 'فشل تقفيل العهدة' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">تقفيل العهدة</h1>

        {message && (
          <div className={`mb-6 p-4 rounded-lg ${message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {message.text}
          </div>
        )}

        {/* اختيار المورد */}
        <div className="mb-6">
          <label className="block text-sm font-semibold mb-2 text-gray-700">اختر مورد العهدة</label>
          <select
            value={selectedProvider}
            onChange={handleProviderChange}
            className="select max-w-xs"
          >
            <option value="">-- اختر مورد --</option>
            {PROVIDERS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        {/* الإحصائيات */}
        {selectedProvider && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <div className="text-sm text-gray-600">إجمالي العهدة</div>
              <div className="text-2xl font-bold text-blue-600">{stats.totalCustody.toFixed(2)}</div>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
              <div className="text-sm text-gray-600">المصروف</div>
              <div className="text-2xl font-bold text-yellow-600">{stats.totalSpent.toFixed(2)}</div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <div className="text-sm text-gray-600">المتبقي</div>
              <div className="text-2xl font-bold text-green-600">{stats.totalRemaining.toFixed(2)}</div>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
              <div className="text-sm text-gray-600">عدد العمليات</div>
              <div className="text-2xl font-bold text-purple-600">{stats.recordCount}</div>
            </div>
          </div>
        )}

        {/* الجدول */}
        {selectedProvider && (
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>
                    <input
                      type="checkbox"
                      checked={selectedRecords.size === records.length && records.length > 0}
                      onChange={toggleAllRecords}
                      className="w-4 h-4"
                    />
                  </th>
                  <th>التاريخ</th>
                  <th>اسم التاجر</th>
                  <th>قيمة العهدة</th>
                  <th>المصروف</th>
                  <th>المتبقي</th>
                  <th>ملاحظات</th>
                </tr>
              </thead>
              <tbody>
                {records.length > 0 ? (
                  records.map((record) => (
                    <tr key={record.id}>
                      <td>
                        <input
                          type="checkbox"
                          checked={selectedRecords.has(record.id)}
                          onChange={() => toggleRecord(record.id)}
                          className="w-4 h-4"
                        />
                      </td>
                      <td>{new Date(record.date).toLocaleDateString('ar-EG')}</td>
                      <td>{record.merchantName}</td>
                      <td>{record.custodyValue.toFixed(2)}</td>
                      <td>{record.spent.toFixed(2)}</td>
                      <td className="font-bold text-green-600">{record.remaining.toFixed(2)}</td>
                      <td>{record.notes}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="text-center text-gray-500 py-8">
                      لا توجد عمليات مفتوحة
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* زر التقفيل */}
        {selectedProvider && records.length > 0 && (
          <div className="mt-8 flex gap-4 justify-end">
            <button
              onClick={handleCloseCustody}
              disabled={loading || selectedRecords.size === 0}
              className="btn btn-success disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'جاري التقفيل...' : `اعتماد وتقفيل العهدة (${selectedRecords.size})`}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
