// 認証情報をCookieで管理するシンプルな仕組み（DB実装前の暫定版）

export type UserRole = "admin" | "employee";

export interface AuthUser {
  id: string;
  name: string;
  role: UserRole;
}

// ダミーユーザー（後でDBに置き換え）
export const DEMO_USERS: AuthUser[] = [
  { id: "admin-1", name: "管理者", role: "admin" },
  { id: "emp-1", name: "田中 太郎", role: "employee" },
  { id: "emp-2", name: "佐藤 花子", role: "employee" },
];
