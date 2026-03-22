export default function AdminDashboard() {
  // ダミーデータ（後でDB連携）
  const stats = [
    { label: "今月の総シフト数", value: "42" },
    { label: "スタッフ数", value: "8" },
    { label: "今月の人件費（予測）", value: "¥320,000" },
    { label: "未確定シフト", value: "3" },
  ];

  const recentShifts = [
    { date: "3/25（火）", staff: "田中 太郎", time: "09:00〜17:00", status: "確定" },
    { date: "3/25（火）", staff: "佐藤 花子", time: "13:00〜21:00", status: "確定" },
    { date: "3/26（水）", staff: "鈴木 次郎", time: "09:00〜17:00", status: "未確定" },
    { date: "3/27（木）", staff: "田中 太郎", time: "13:00〜21:00", status: "確定" },
  ];

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900">ダッシュボード</h2>
        <p className="text-sm text-gray-500 mt-1">2026年3月</p>
      </div>

      {/* サマリーカード */}
      <div className="grid grid-cols-2 gap-4 mb-8 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl border border-gray-200 p-5">
            <p className="text-xs text-gray-500 mb-1">{stat.label}</p>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* 直近のシフト */}
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-900">直近のシフト</h3>
          <a href="/admin/shift" className="text-sm text-blue-600 hover:underline">
            すべて見る
          </a>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-gray-500 border-b border-gray-100">
              <th className="px-6 py-3 text-left">日付</th>
              <th className="px-6 py-3 text-left">スタッフ</th>
              <th className="px-6 py-3 text-left">時間</th>
              <th className="px-6 py-3 text-left">ステータス</th>
            </tr>
          </thead>
          <tbody>
            {recentShifts.map((shift, i) => (
              <tr key={i} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="px-6 py-3 text-gray-700">{shift.date}</td>
                <td className="px-6 py-3 text-gray-700">{shift.staff}</td>
                <td className="px-6 py-3 text-gray-700">{shift.time}</td>
                <td className="px-6 py-3">
                  <span
                    className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
                      shift.status === "確定"
                        ? "bg-green-50 text-green-700"
                        : "bg-yellow-50 text-yellow-700"
                    }`}
                  >
                    {shift.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
