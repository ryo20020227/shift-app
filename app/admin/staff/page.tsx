"use client";

import { useState } from "react";

interface Staff {
  id: number;
  name: string;
  hourlyWage: number;
  yearsOfService: number;
  isSenior: boolean; // ベテラン（新人教育担当可能）
  note: string;
}

const INITIAL_STAFF: Staff[] = [
  { id: 1, name: "田中 太郎", hourlyWage: 1200, yearsOfService: 5, isSenior: true, note: "" },
  { id: 2, name: "佐藤 花子", hourlyWage: 1100, yearsOfService: 3, isSenior: true, note: "" },
  { id: 3, name: "鈴木 次郎", hourlyWage: 1000, yearsOfService: 1, isSenior: false, note: "新人" },
  { id: 4, name: "高橋 美咲", hourlyWage: 1050, yearsOfService: 2, isSenior: false, note: "" },
  { id: 5, name: "伊藤 健太", hourlyWage: 950, yearsOfService: 0, isSenior: false, note: "新人・研修中" },
];

const EMPTY_FORM = { name: "", hourlyWage: "", yearsOfService: "", isSenior: false, note: "" };

export default function StaffPage() {
  const [staffList, setStaffList] = useState<Staff[]>(INITIAL_STAFF);
  const [showModal, setShowModal] = useState(false);
  const [editTarget, setEditTarget] = useState<Staff | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const openCreate = () => {
    setEditTarget(null);
    setForm(EMPTY_FORM);
    setShowModal(true);
  };

  const openEdit = (staff: Staff) => {
    setEditTarget(staff);
    setForm({
      name: staff.name,
      hourlyWage: String(staff.hourlyWage),
      yearsOfService: String(staff.yearsOfService),
      isSenior: staff.isSenior,
      note: staff.note,
    });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.name.trim() || !form.hourlyWage || !form.yearsOfService) return;
    const data = {
      name: form.name.trim(),
      hourlyWage: Number(form.hourlyWage),
      yearsOfService: Number(form.yearsOfService),
      isSenior: form.isSenior,
      note: form.note,
    };
    if (editTarget) {
      setStaffList((prev) =>
        prev.map((s) => (s.id === editTarget.id ? { ...s, ...data } : s))
      );
    } else {
      setStaffList((prev) => [...prev, { id: Date.now(), ...data }]);
    }
    setShowModal(false);
  };

  const handleDelete = (id: number) => {
    if (!confirm("このスタッフを削除しますか？")) return;
    setStaffList((prev) => prev.filter((s) => s.id !== id));
  };

  const totalMonthlyWage = staffList.reduce((sum, s) => sum + s.hourlyWage * 160, 0);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900">スタッフ管理</h2>
          <p className="text-sm text-gray-500 mt-1">スタッフの登録・時給・勤務年数を管理します</p>
        </div>
        <button
          onClick={openCreate}
          className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
        >
          ＋ スタッフ追加
        </button>
      </div>

      {/* サマリー */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-xs text-gray-500 mb-1">スタッフ数</p>
          <p className="text-2xl font-bold text-gray-900">{staffList.length}名</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-xs text-gray-500 mb-1">ベテラン（教育担当可）</p>
          <p className="text-2xl font-bold text-gray-900">
            {staffList.filter((s) => s.isSenior).length}名
          </p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-xs text-gray-500 mb-1">月間人件費（概算・160h）</p>
          <p className="text-2xl font-bold text-gray-900">¥{totalMonthlyWage.toLocaleString()}</p>
        </div>
      </div>

      {/* スタッフ一覧 */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-gray-500 border-b border-gray-100 bg-gray-50">
              <th className="px-6 py-3 text-left">名前</th>
              <th className="px-6 py-3 text-left">時給</th>
              <th className="px-6 py-3 text-left">勤務年数</th>
              <th className="px-6 py-3 text-left">区分</th>
              <th className="px-6 py-3 text-left">備考</th>
              <th className="px-6 py-3 text-left">操作</th>
            </tr>
          </thead>
          <tbody>
            {staffList.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-gray-400">
                  スタッフが登録されていません
                </td>
              </tr>
            )}
            {staffList.map((staff) => (
              <tr key={staff.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="px-6 py-3 font-medium text-gray-900">{staff.name}</td>
                <td className="px-6 py-3 text-gray-700">¥{staff.hourlyWage.toLocaleString()}</td>
                <td className="px-6 py-3 text-gray-700">{staff.yearsOfService}年</td>
                <td className="px-6 py-3">
                  <span
                    className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
                      staff.isSenior
                        ? "bg-blue-50 text-blue-700"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {staff.isSenior ? "ベテラン" : "一般"}
                  </span>
                </td>
                <td className="px-6 py-3 text-gray-500">{staff.note || "—"}</td>
                <td className="px-6 py-3 flex gap-3">
                  <button
                    onClick={() => openEdit(staff)}
                    className="text-blue-500 hover:text-blue-700 text-xs"
                  >
                    編集
                  </button>
                  <button
                    onClick={() => handleDelete(staff.id)}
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
              {editTarget ? "スタッフを編集" : "スタッフを追加"}
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">名前</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="例：田中 太郎"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">時給（円）</label>
                  <input
                    type="number"
                    value={form.hourlyWage}
                    onChange={(e) => setForm({ ...form, hourlyWage: e.target.value })}
                    placeholder="1000"
                    min={0}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">勤務年数</label>
                  <input
                    type="number"
                    value={form.yearsOfService}
                    onChange={(e) => setForm({ ...form, yearsOfService: e.target.value })}
                    placeholder="0"
                    min={0}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="isSenior"
                  checked={form.isSenior}
                  onChange={(e) => setForm({ ...form, isSenior: e.target.checked })}
                  className="w-4 h-4 rounded border-gray-300 text-blue-600"
                />
                <label htmlFor="isSenior" className="text-sm text-gray-700">
                  ベテラン（新人教育担当可能）
                </label>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">備考</label>
                <input
                  type="text"
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                  placeholder="例：新人、研修中 など"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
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
                disabled={!form.name.trim() || !form.hourlyWage || !form.yearsOfService}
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
