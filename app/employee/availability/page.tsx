"use client";

import { useState } from "react";

type Preference = "希望" | "不可" | "どちらでも";

interface DayPreference {
  date: string;
  preference: Preference;
}

const PREFERENCE_OPTIONS: { value: Preference; label: string; color: string }[] = [
  { value: "希望", label: "○ 希望", color: "bg-green-500 text-white" },
  { value: "どちらでも", label: "△ どちらでも", color: "bg-yellow-400 text-white" },
  { value: "不可", label: "× 不可", color: "bg-red-400 text-white" },
];

function getDaysInMonth(year: number, month: number): Date[] {
  const days: Date[] = [];
  const date = new Date(year, month, 1);
  while (date.getMonth() === month) {
    days.push(new Date(date));
    date.setDate(date.getDate() + 1);
  }
  return days;
}

function formatDate(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

const WEEKDAYS = ["日", "月", "火", "水", "木", "金", "土"];

export default function AvailabilityPage() {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [preferences, setPreferences] = useState<Record<string, Preference>>({});
  const [weeklyHours, setWeeklyHours] = useState("20");
  const [saved, setSaved] = useState(false);

  const days = getDaysInMonth(year, month);
  const firstDayOfWeek = days[0].getDay();

  const setPreference = (date: string, pref: Preference) => {
    setPreferences((prev) => {
      if (prev[date] === pref) {
        const next = { ...prev };
        delete next[date];
        return next;
      }
      return { ...prev, [date]: pref };
    });
    setSaved(false);
  };

  const handlePrevMonth = () => {
    if (month === 0) { setMonth(11); setYear(y => y - 1); }
    else setMonth(m => m - 1);
  };

  const handleNextMonth = () => {
    if (month === 11) { setMonth(0); setYear(y => y + 1); }
    else setMonth(m => m + 1);
  };

  const handleSave = () => {
    // 後でAPI保存に置き換え
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const hopeDays = Object.values(preferences).filter(p => p === "希望").length;
  const ngDays = Object.values(preferences).filter(p => p === "不可").length;

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">希望シフト入力</h2>
        <p className="text-sm text-gray-500 mt-1">働きたい日・働けない日を登録してください</p>
      </div>

      {/* 週当たり希望時間 */}
      <div className="bg-white rounded-xl border border-gray-200 px-6 py-4 mb-4 flex items-center gap-4">
        <label className="text-sm font-medium text-gray-700">週当たりの希望勤務時間</label>
        <div className="flex items-center gap-2">
          <input
            type="number"
            value={weeklyHours}
            onChange={(e) => setWeeklyHours(e.target.value)}
            min={0}
            max={60}
            className="w-20 border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-center"
          />
          <span className="text-sm text-gray-600">時間 / 週</span>
        </div>
      </div>

      {/* カレンダー */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        {/* ヘッダー */}
        <div className="flex items-center justify-between mb-4">
          <button onClick={handlePrevMonth} className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600">
            ‹
          </button>
          <h3 className="font-semibold text-gray-900">
            {year}年 {month + 1}月
          </h3>
          <button onClick={handleNextMonth} className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600">
            ›
          </button>
        </div>

        {/* 凡例 */}
        <div className="flex gap-3 mb-4 flex-wrap">
          {PREFERENCE_OPTIONS.map((opt) => (
            <span key={opt.value} className={`text-xs px-2 py-1 rounded-full font-medium ${opt.color}`}>
              {opt.label}
            </span>
          ))}
          <span className="text-xs px-2 py-1 rounded-full font-medium bg-gray-100 text-gray-500">
            未入力
          </span>
        </div>

        {/* 曜日ヘッダー */}
        <div className="grid grid-cols-7 mb-1">
          {WEEKDAYS.map((d, i) => (
            <div
              key={d}
              className={`text-center text-xs font-medium py-1 ${i === 0 ? "text-red-500" : i === 6 ? "text-blue-500" : "text-gray-500"}`}
            >
              {d}
            </div>
          ))}
        </div>

        {/* 日付グリッド */}
        <div className="grid grid-cols-7 gap-1">
          {/* 空白（月初の曜日合わせ） */}
          {Array.from({ length: firstDayOfWeek }).map((_, i) => (
            <div key={`empty-${i}`} />
          ))}

          {days.map((day) => {
            const dateStr = formatDate(day);
            const pref = preferences[dateStr];
            const isToday = formatDate(today) === dateStr;
            const weekday = day.getDay();

            let bgColor = "bg-gray-50 hover:bg-gray-100";
            if (pref === "希望") bgColor = "bg-green-100 hover:bg-green-200 border-green-300";
            if (pref === "不可") bgColor = "bg-red-100 hover:bg-red-200 border-red-300";
            if (pref === "どちらでも") bgColor = "bg-yellow-100 hover:bg-yellow-200 border-yellow-300";

            return (
              <div key={dateStr} className="relative">
                <button
                  className={`w-full aspect-square rounded-lg border text-sm font-medium transition-colors ${bgColor} ${isToday ? "ring-2 ring-blue-400" : "border-gray-200"} ${weekday === 0 ? "text-red-500" : weekday === 6 ? "text-blue-500" : "text-gray-700"}`}
                  onClick={() => {
                    const current = preferences[dateStr];
                    const options: Preference[] = ["希望", "どちらでも", "不可"];
                    if (!current) {
                      setPreference(dateStr, "希望");
                    } else {
                      const nextIdx = (options.indexOf(current) + 1) % options.length;
                      if (nextIdx === 0) {
                        setPreferences(prev => { const next = { ...prev }; delete next[dateStr]; return next; });
                      } else {
                        setPreference(dateStr, options[nextIdx]);
                      }
                    }
                    setSaved(false);
                  }}
                >
                  <span className="block text-center">{day.getDate()}</span>
                  {pref && (
                    <span className="block text-center text-xs leading-none">
                      {pref === "希望" ? "○" : pref === "不可" ? "×" : "△"}
                    </span>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* サマリー＋保存 */}
      <div className="mt-4 flex items-center justify-between bg-white rounded-xl border border-gray-200 px-6 py-4">
        <div className="flex gap-6 text-sm text-gray-600">
          <span>希望日：<strong className="text-green-600">{hopeDays}日</strong></span>
          <span>不可日：<strong className="text-red-500">{ngDays}日</strong></span>
        </div>
        <button
          onClick={handleSave}
          className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-6 py-2 rounded-lg transition-colors"
        >
          {saved ? "保存しました ✓" : "保存する"}
        </button>
      </div>
    </div>
  );
}
