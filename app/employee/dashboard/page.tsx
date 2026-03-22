"use client";

import { useEffect, useState } from "react";

export default function EmployeeDashboard() {
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const raw = sessionStorage.getItem("user");
    if (raw) setUserName(JSON.parse(raw).name);
  }, []);

  const myShifts = [
    { date: "3/25（火）", time: "09:00〜17:00", hours: 8 },
    { date: "3/27（木）", time: "13:00〜21:00", hours: 8 },
    { date: "3/29（土）", time: "09:00〜17:00", hours: 8 },
  ];

  const totalHours = myShifts.reduce((sum, s) => sum + s.hours, 0);
  const hourlyWage = 1100; // 後で設定から取得

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900">
          こんにちは、{userName}さん
        </h2>
        <p className="text-sm text-gray-500 mt-1">2026年3月のシフト状況</p>
      </div>

      {/* サマリーカード */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-xs text-gray-500 mb-1">今月の勤務日数</p>
          <p className="text-2xl font-bold text-gray-900">{myShifts.length}日</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-xs text-gray-500 mb-1">今月の予測収入</p>
          <p className="text-2xl font-bold text-gray-900">
            ¥{(totalHours * hourlyWage).toLocaleString()}
          </p>
        </div>
      </div>

      {/* 今月のシフト一覧 */}
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-900">今月のシフト</h3>
          <a href="/employee/availability" className="text-sm text-blue-600 hover:underline">
            希望を入力する
          </a>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-gray-500 border-b border-gray-100">
              <th className="px-6 py-3 text-left">日付</th>
              <th className="px-6 py-3 text-left">時間</th>
              <th className="px-6 py-3 text-left">勤務時間</th>
            </tr>
          </thead>
          <tbody>
            {myShifts.map((shift, i) => (
              <tr key={i} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="px-6 py-3 text-gray-700">{shift.date}</td>
                <td className="px-6 py-3 text-gray-700">{shift.time}</td>
                <td className="px-6 py-3 text-gray-700">{shift.hours}時間</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
