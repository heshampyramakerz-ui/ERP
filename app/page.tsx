import { getPurchases } from '@/lib/notion'

export default async function Home() {
  const purchases = await getPurchases()
  
  const stats = {
    totalRecords: purchases.length,
    openRecords: purchases.filter(p => p.status === 'Open').length,
    closedRecords: purchases.filter(p => p.status === 'Closed').length,
    totalCustodyValue: purchases.reduce((sum, p) => sum + p.custodyValue, 0),
    totalSpent: purchases.reduce((sum, p) => sum + p.spent, 0),
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-800 mb-2">مرحباً بك</h1>
        <p className="text-gray-600">نظام إدارة المشتريات والعهد</p>
      </div>

      {/* البطاقات الإحصائية */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-lg shadow-lg p-6">
          <div className="text-sm opacity-90 mb-2">إجمالي السجلات</div>
          <div className="text-3xl font-bold">{stats.totalRecords}</div>
        </div>

        <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white rounded-lg shadow-lg p-6">
          <div className="text-sm opacity-90 mb-2">العمليات المفتوحة</div>
          <div className="text-3xl font-bold">{stats.openRecords}</div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-lg shadow-lg p-6">
          <div className="text-sm opacity-90 mb-2">العمليات المقفولة</div>
          <div className="text-3xl font-bold">{stats.closedRecords}</div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-lg shadow-lg p-6">
          <div className="text-sm opacity-90 mb-2">إجمالي العهدة</div>
          <div className="text-3xl font-bold">{stats.totalCustodyValue.toFixed(0)}</div>
        </div>

        <div className="bg-gradient-to-br from-pink-500 to-pink-600 text-white rounded-lg shadow-lg p-6">
          <div className="text-sm opacity-90 mb-2">إجمالي المصروف</div>
          <div className="text-3xl font-bold">{stats.totalSpent.toFixed(0)}</div>
        </div>
      </div>

      {/* آخر العمليات */}
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">آخر العمليات</h2>
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>التاريخ</th>
                <th>المورد</th>
                <th>التاجر</th>
                <th>قيمة العهدة</th>
                <th>المصروف</th>
                <th>الحالة</th>
              </tr>
            </thead>
            <tbody>
              {purchases.slice(0, 10).map((purchase) => (
                <tr key={purchase.id}>
                  <td>{new Date(purchase.date).toLocaleDateString('ar-EG')}</td>
                  <td>{purchase.provider}</td>
                  <td>{purchase.merchantName}</td>
                  <td>{purchase.custodyValue.toFixed(2)}</td>
                  <td>{purchase.spent.toFixed(2)}</td>
                  <td>
                    <span
                      className={`px-2 py-1 rounded text-sm font-semibold ${
                        purchase.status === 'Open'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-green-100 text-green-800'
                      }`}
                    >
                      {purchase.status === 'Open' ? 'مفتوح' : 'مقفول'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* تعليمات سريعة */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-bold text-blue-900 mb-4">📋 تعليمات سريعة</h3>
        <ul className="space-y-2 text-blue-800">
          <li>✓ استخدم <strong>إضافة مشتريات</strong> لإدراج عمليات شراء جديدة</li>
          <li>✓ استخدم <strong>تقفيل العهدة</strong> لإغلاق العمليات المفتوحة</li>
          <li>✓ استخدم <strong>التقارير</strong> للبحث والتصفية والطباعة</li>
          <li>✓ تأكد من تعبئة جميع البيانات المطلوبة</li>
        </ul>
      </div>
    </div>
  )
}
