"use client";

import { useState } from "react";

type Status = "確定" | "未確定";

interface Shift {
  id: number;
  date: string;
  staff: string;
  startTime: string;
  endTime: string;
  status: Status;
}

const INITIAL_SHIFTS: Shift[] = [
  { id: 1, date: "2026-03-25", staff: "田中 太郎", startTime: "09:00", endTime: "17:00", status: "確定" },
  { id: 2, date: "2026-03-25", staff: "佐藤 花子", startTime: "13:00", endTime: "21:00", status: "確定" },
  { id: 3, date: "2026-03-26", staff: "鈴木 次郎", startTime: "09:00", endTime: "17:00", status: "未確定" },
  { id: 4, date: "2026-03-27", staff: "田中 太郎", startTime: "13:00", endTime: "21:00", status: "確定" },
  { id: 5, date: "2026-03-28", staff: "佐藤 花子", startTime: "09:00", endTime: "17:00", status: "未確定" },
];

const STAFF_LIST = ["田中 太郎", "佐藤 花子", "鈴木 次郎", "高橋 美咲", "伊藤 健太"];

const EMPTY_FORM = { date: "", staff: "", startTime: "", endTime: "" };

function calcHours(start: string, end: string): number {
  if (!start || !end) return 0;
  const [sh, sm] = start.split(":").map(Number);
  const [eh, em] = end.split(":").map(Number);
  return Math.max(0, (eh * 60 + em - sh * 60 - sm) / 60);
}

export default function ShiftPage() {
  const [shifts, setShifts] = useState<Shift[]>(INITIAL_SHIFTS);
  const [showModal, setShowModal] = useState(false);
  const [editTarget, setEditTarget] = useState<Shift | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [filterDate, setFilterDate] = useState("");

  const openCreate = () => {
    setEditTarget(null);
    setForm(EMPTY_FORM);
    setShowModal(true);
  };

  const openEdit = (shift: Shift) => {
    setEditTarget(shift);
    setForm({ date: shift.date, staff: shift.staff, startTime: shift.startTime, endTime: shift.endTime });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.date || !form.staff || !form.startTime || !form.endTime) return;
    if (editTarget) {
      setShifts((prev) =>
        prev.map((s) => (s.id === editTarget.id ? { ...s, ...form } : s))
      );
    } else {
      setShifts((prev) => [
        ...prev,
        { id: Date.now(), ...form, status: "未確定" },
      ]);
    }
    setShowModal(false);
  };

  const handleDelete = (id: number) => {
    if (!confirm("このシフトを削除しますか？")) return;
    setShifts((prev) => prev.filter((s) => s.id !== id));
  };

  const toggleStatus = (id: number) => {
    setShifts((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, status: s.status === "確定" ? "未確定" : "確定" } : s
      )
    );
  };

  const filtered = filterDate
    ? shifts.filter((s) => s.date === filterDate)
    : shifts;

  const sorted = [...filtered].sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900">シフト管理</h2>
          <p className="text-sm text-gray-500 mt-1">シフトの作成・編集・確定を行います</p>
        </div>
        <button
          onClick={openCreate}
          className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
        >
          ＋ シフト追加
        </button>
      </div>

      {/* フィルター */}
      <div className="bg-white rounded-xl border border-gray-200 px-6 py-4 mb-4 flex items-center gap-4">
        <label className="text-sm text-gray-600 font-medium">日付で絞り込み</label>
        <input
          type="date"
          value={filterDate}
          onChange={(e) => setFilterDate(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {filterDate && (
          <button
            onClick={() => setFilterDate("")}
            className="text-sm text-gray-400 hover:text-gray-600"
          >
            クリア
          </button>
        )}
        <span className="ml-auto text-sm text-gray-400">{sorted.length}件</span>
      </div>

      {/* シフト一覧 */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-gray-500 border-b border-gray-100 bg-gray-50">
              <th className="px-6 py-3 text-left">日付</th>
              <th className="px-6 py-3 text-left">スタッフ</th>
              <th className="px-6 py-3 text-left">時間</th>
              <th className="px-6 py-3 text-left">勤務時間</th>
              <th className="px-6 py-3 text-left">ステータス</th>
              <th className="px-6 py-3 text-left">操作</th>
            </tr>
          </thead>
          <tbody>
            {sorted.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-gray-400">
                  シフトがありません
                </td>
              </tr>
            )}
            {sorted.map((shift) => (
              <tr key={shift.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="px-6 py-3 text-gray-700">
                  {new Date(shift.date).toLocaleDateString("ja-JP", {
                    month: "long", day: "numeric", weekday: "short",
                  })}
                </td>
                <td className="px-6 py-3 text-gray-700">{shift.staff}</td>
                <td className="px-6 py-3 text-gray-700">{shift.startTime}〜{shift.endTime}</td>
                <td className="px-6 py-3 text-gray-700">
                  {calcHours(shift.startTime, shift.endTime)}時間
                </td>
                <td className="px-6 py-3">
                  <button
                    onClick={() => toggleStatus(shift.id)}
                    className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      shift.status === "確定"
                        ? "bg-green-50 text-green-700 hover:bg-green-100"
                        : "bg-yellow-50 text-yellow-700 hover:bg-yellow-100"
                    }`}
                  >
                    {shift.status}
                  </button>
                </td>
                <td className="px-6 py-3 flex gap-3">
                  <button
                    onClick={() => openEdit(shift)}
                    className="text-blue-500 hover:text-blue-700 text-xs"
                  >
                    編集
                  </button>
                  <button
                    onClick={() => handleDelete(shift.id)}
                    className="text-red-400 hover:text-red-600 text-xs"
                  >
                    削除
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* モーダル */}
      {showModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-5">
              {editTarget ? "シフトを編集" : "シフトを追加"}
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
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">スタッフ</label>
                <select
                  value={form.staff}
                  onChange={(e) => setForm({ ...form, staff: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">選択してください</option>
                  {STAFF_LIST.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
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
                disabled={!form.date || !form.staff || !form.startTime || !form.endTime}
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
