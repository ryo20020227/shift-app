"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/app/_components/Sidebar";

const NAV_ITEMS = [
  { label: "ダッシュボード", href: "/admin/dashboard" },
  { label: "シフト管理", href: "/admin/shift" },
  { label: "スタッフ管理", href: "/admin/staff" },
  { label: "相性・設定", href: "/admin/settings" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const raw = sessionStorage.getItem("user");
    if (!raw) {
      router.push("/login");
      return;
    }
    const user = JSON.parse(raw);
    if (user.role !== "admin") {
      router.push("/login");
      return;
    }
    setUserName(user.name);
  }, [router]);

  if (!userName) return null;

  return (
    <div className="flex min-h-screen">
      <Sidebar items={NAV_ITEMS} userName={userName} role="admin" />
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
