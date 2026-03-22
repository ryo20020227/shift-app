"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

interface NavItem {
  label: string;
  href: string;
}

interface SidebarProps {
  items: NavItem[];
  userName: string;
  role: string;
}

export default function Sidebar({ items, userName, role }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    sessionStorage.removeItem("user");
    router.push("/login");
  };

  return (
    <aside className="w-56 min-h-screen bg-white border-r border-gray-200 flex flex-col">
      {/* ロゴ */}
      <div className="px-6 py-5 border-b border-gray-100">
        <h1 className="text-base font-bold text-gray-900">シフト管理</h1>
        <p className="text-xs text-gray-400 mt-0.5">
          {role === "admin" ? "管理者" : "従業員"}
        </p>
      </div>

      {/* ナビゲーション */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {items.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-blue-50 text-blue-700"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* ユーザー情報 */}
      <div className="px-4 py-4 border-t border-gray-100">
        <p className="text-sm font-medium text-gray-900 truncate">{userName}</p>
        <button
          onClick={handleLogout}
          className="text-xs text-gray-400 hover:text-red-500 mt-1 transition-colors"
        >
          ログアウト
        </button>
      </div>
    </aside>
  );
}
