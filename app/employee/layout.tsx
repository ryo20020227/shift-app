"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/app/_components/Sidebar";

const NAV_ITEMS = [
  { label: "ダッシュボード", href: "/employee/dashboard" },
  { label: "希望シフト入力", href: "/employee/availability" },
  { label: "勤怠・収入管理", href: "/employee/timesheet" },
];

export default function EmployeeLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const raw = sessionStorage.getItem("user");
    if (!raw) {
      router.push("/login");
      return;
    }
    const user = JSON.parse(raw);
    if (user.role !== "employee") {
      router.push("/login");
      return;
    }
    setUserName(user.name);
  }, [router]);

  if (!userName) return null;

  return (
    <div className="flex min-h-screen">
      <Sidebar items={NAV_ITEMS} userName={userName} role="employee" />
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
