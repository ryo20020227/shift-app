"use client";

import { useState } from "react";

interface WorkRecord {
  id: number;
  date: string;
  startTime: string;
  endTime: string;
  breakMinutes: number;
}

const INITIAL_RECORDS: WorkRecord[] = [
  { id: 1, date: "2026-03-05", startTime: "09:00", endTime: "17:00", breakMinutes: 60 },
  { id: 2, date: "2026-03-10", startTime: "13:00", endTime: "21:00", breakMinutes: 60 },
  { id: 3, date: "2026-03-15", startTime: "09:00", endTime: "17:00", breakMinutes: 60 },
];

const HOURLY_WAGE = 1100;
const EMPTY_FORM = { date: "", startTime: "", endTime: "", breakMinutes: "60" };

function calcActualHours(start: string, end: string, breakMinutes: number): number {
  if (!start || !end) return 0;
  const [sh, sm] = start.split(":").map(Number);
  const [eh, em] = end.split(":").map(Number);
  const totalMinutes = eh * 60 + em - sh * 60 - sm - breakMinutes;
  return Math.max(0, totalMinutes / 60);
}

export default function TimesheetPage() {
  const [records, setRecords] = useState<WorkRecord[]>(INITIAL_RECORDS);
  const [showModal, setShowModal] = useState(false);
  const [editTarget, setEditTarget] = useState<WorkRecord | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const openCreate = () => {
    setEditTarget(null);
    setForm(EMPTY_FORM);
    setShowModal(true);
  };

  const openEdit = (record: WorkRecord) => {
    setEditTarget(record);
    setForm({
      date: record.date,
      startTime: record.startTime,
      endTime: record.endTime,
      breakMinutes: String(record.breakMinutes),
    });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.date || !form.startTime || !form.endTime) return;
    const data = {
      date: form.date,
      startTime: form.startTime,
      endTime: form.endTime,
      breakMinutes: Number(form.breakMinutes) || 0,
    };
    if (editTarget) {
      setRecords((prev) =>
        prev.map((r) => (r.id === editTarget.id ? { ...r, ...data } : r))
      );
    } else {
      setRecords((prev) => [...prev, { id: Date.now(), ...data }]);
    }
    setShowModal(false);
  };

  const handleDelete = (id: number) => {
    if (!confirm("この記録を削除しますか？")) return;
    setRecords((prev) => prev.filter((r) => r.id !== id));
  };

  const sorted = [...records].sort((a, b) => a.date.localeCompare(b.date));
  const totalHours = sorted.reduce(
    (sum, r) => sum + calcActualHours(r.startTime, r.endTime, r.breakMinutes),
    0
  );
  const totalIncome = Math.floor(totalHours * HOURLY_WAGE);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900">勤怠・収入管理</h2>
          <p className="text-sm text-gray-500 mt-1">実際の労働時間を登録して月収を確認できます</p>
        </div>
        <button
          onClick={openCreate}
          className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
        >
          ＋ 勤怠を追加
        </button>
      </div>

      {/* サマリー */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-xs text-gray-500 mb-1">今月の総労働時間</p>
          <p className="text-2xl font-bold text-gray-900">{totalHours.toFixed(1)}時間</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-xs text-gray-500 mb-1">今月の収入（時給 ¥{HOURLY_WAGE.toLocaleString()}）</p>
          <p className="text-2xl font-bold text-gray-900">¥{totalIncome.toLocaleString()}</p>
        </div>
      </div>

      {/* 勤怠一覧 */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-gray-500 border-b border-gray-100 bg-gray-50">
              <th className="px-6 py-3 text-left">日付</th>
              <th className="px-6 py-3 text-left">時間</th>
              <th className="px-6 py-3 text-left">休憩</th>
              <th className="px-6 py-3 text-left">実労働時間</th>
              <th className="px-6 py-3 text-left">収入</th>
              <th className="px-6 py-3 text-left">操作</th>
            </tr>
          </thead>
          <tbody>
            {sorted.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-gray-400">
                  勤怠記録がありません
                </td>
              </tr>
            )}
            {sorted.map((record) => {
              const hours = calcActualHours(record.startTime, record.endTime, record.breakMinutes);
              return (
                <tr key={record.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-3 text-gray-700">
                    {new Date(record.date).toLocaleDateString("ja-JP", {
                      month: "long", day: "numeric", weekday: "short",
                    })}
                  </td>
                  <td className="px-6 py-3 text-gray-700">{record.startTime}〜{record.endTime}</td>
                  <td className="px-6 py-3 text-gray-700">{record.breakMinutes}分</td>
                  <td className="px-6 py-3 text-gray-700">{hours.toFixed(1)}時間</td>
                  <td className="px-6 py-3 text-gray-700">¥{Math.floor(hours * HOURLY_WAGE).toLocaleString()}</td>
                  <td className="px-6 py-3 flex gap-3">
                    <button onClick={() => openEdit(record)} className="text-blue-500 hover:text-blue-700 text-xs">編集</button>
                    <button onClick={() => handleDelete(record.id)} className="text-red-400 hover:text-red-600 text-xs">削除</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* モーダル */}
      {showModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-5">
              {editTarget ? "勤怠を編集" : "勤怠を追加"}
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">日付</label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">開始時間</label>
                  <input
                    type="time"
                    value={form.startTime}
                    onChange={(e) => setForm({ ...form, startTime: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">終了時間</label>
                  <input
                    type="time"
                    value={form.endTime}
                    onChange={(e) => setForm({ ...form, endTime: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">休憩時間（分）</label>
                <input
                  type="number"
                  value={form.breakMinutes}
                  onChange={(e) => setForm({ ...form, breakMinutes: e.target.value })}
                  min={0}
                  step={15}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              {form.startTime && form.endTime && (
                <div className="bg-blue-50 rounded-lg px-4 py-3 text-sm text-blue-700">
                  実労働時間：{calcActualHours(form.startTime, form.endTime, Number(form.breakMinutes) || 0).toFixed(1)}時間
                  　収入：¥{Math.floor(calcActualHours(form.startTime, form.endTime, Number(form.breakMinutes) || 0) * HOURLY_WAGE).toLocaleString()}
                </div>
              )}
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg text-sm hover:bg-gray-50 transition-colors"
              >
                キャンセル
              </button>
              <button
                onClick={handleSave}
                disabled={!form.date || !form.startTime || !form.endTime}
                className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white py-2 rounded-lg text-sm font-medium transition-colors"
              >
                {editTarget ? "更新" : "追加"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
