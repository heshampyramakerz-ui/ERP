'use client'

import { useState } from 'react'
import { Purchase } from '@/lib/notion'

interface PurchaseFormProps {
  onSuccess?: () => void
}

const PROVIDERS = ['مورد1', 'مورد2', 'مورد3', 'مورد4']

export default function PurchaseForm({ onSuccess }: PurchaseFormProps) {
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [formData, setFormData] = useState<Omit<Purchase, 'id' | 'remaining'>>({
    date: new Date().toISOString().split('T')[0],
    provider: '',
    custodyValue: 0,
    purchaseItems: '',
    merchantName: '',
    purchaseRequest: '',
    invoiceNumber: '',
    entryPermitNumber: '',
    total: 0,
    spent: 0,
    notes: '',
    status: 'Open',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: name.includes('Value') || name.includes('total') || name.includes('spent') ? parseFloat(value) || 0 : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage(null)

    try {
      const response = await fetch('/api/purchases', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error('Failed to create purchase')
      }

      setMessage({ type: 'success', text: 'تم إضافة المشتريات بنجاح' })
      setFormData({
        date: new Date().toISOString().split('T')[0],
        provider: '',
        custodyValue: 0,
        purchaseItems: '',
        merchantName: '',
        purchaseRequest: '',
        invoiceNumber: '',
        entryPermitNumber: '',
        total: 0,
        spent: 0,
        notes: '',
        status: 'Open',
      })
      onSuccess?.()
    } catch (error) {
      setMessage({ type: 'error', text: 'حدث خطأ أثناء إضافة المشتريات' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-8 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">إضافة مشتريات جديدة</h2>

      {message && (
        <div className={`mb-6 p-4 rounded-lg ${message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {message.text}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* التاريخ */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-700">التاريخ</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
            className="input"
          />
        </div>

        {/* مورد العهدة */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-700">مورد العهدة</label>
          <select
            name="provider"
            value={formData.provider}
            onChange={handleChange}
            required
            className="select"
          >
            <option value="">اختر مورد</option>
            {PROVIDERS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        {/* قيمة العهدة */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-700">قيمة العهدة</label>
          <input
            type="number"
            name="custodyValue"
            value={formData.custodyValue}
            onChange={handleChange}
            required
            className="input"
            min="0"
            step="0.01"
          />
        </div>

        {/* اسم التاجر */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-700">اسم التاجر</label>
          <input
            type="text"
            name="merchantName"
            value={formData.merchantName}
            onChange={handleChange}
            required
            className="input"
          />
        </div>

        {/* رقم الفاتورة */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-700">رقم الفاتورة</label>
          <input
            type="text"
            name="invoiceNumber"
            value={formData.invoiceNumber}
            onChange={handleChange}
            className="input"
          />
        </div>

        {/* رقم إذن الدخول */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-700">رقم إذن الدخول</label>
          <input
            type="text"
            name="entryPermitNumber"
            value={formData.entryPermitNumber}
            onChange={handleChange}
            className="input"
          />
        </div>

        {/* طلب الشراء */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-700">طلب الشراء</label>
          <input
            type="text"
            name="purchaseRequest"
            value={formData.purchaseRequest}
            onChange={handleChange}
            className="input"
          />
        </div>

        {/* الإجمالي/المصروف */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-700">الإجمالي/المصروف</label>
          <input
            type="number"
            name="total"
            value={formData.total}
            onChange={handleChange}
            className="input"
            min="0"
            step="0.01"
          />
        </div>

        {/* المصروف */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-700">المصروف</label>
          <input
            type="number"
            name="spent"
            value={formData.spent}
            onChange={handleChange}
            className="input"
            min="0"
            step="0.01"
          />
        </div>
      </div>

      {/* المشتريات */}
      <div className="mt-6">
        <label className="block text-sm font-semibold mb-2 text-gray-700">المشتريات</label>
        <textarea
          name="purchaseItems"
          value={formData.purchaseItems}
          onChange={handleChange}
          className="input"
          rows={3}
          required
        />
      </div>

      {/* ملاحظات */}
      <div className="mt-6">
        <label className="block text-sm font-semibold mb-2 text-gray-700">ملاحظات</label>
        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          className="input"
          rows={2}
        />
      </div>

      {/* الأزرار */}
      <div className="mt-8 flex gap-4 justify-end">
        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'جاري الحفظ...' : 'حفظ المشتريات'}
        </button>
      </div>
    </form>
  )
}
