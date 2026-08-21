import type { Metadata } from "next";
import { isExpired, listUsers } from "@/lib/users";
import CreateUserForm from "./CreateUserForm";
import DeleteUserButton from "./DeleteUserButton";
import RenewUserForm from "./RenewUserForm";

export const metadata: Metadata = { title: "Quản lý tài khoản — KhoaMatGoc" };

const ROLE_LABELS: Record<string, string> = {
  admin: "Admin",
  student: "Học viên",
};

export default async function AdminUsersPage() {
  const users = await listUsers();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Quản lý tài khoản</h1>
        <p className="mt-1 text-sm text-muted-foreground">{users.length} tài khoản</p>
      </div>

      <CreateUserForm />

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-left text-sm">
          <thead className="bg-surface text-xs uppercase text-muted-foreground">
            <tr>
              <th className="px-4 py-2.5 font-medium">Tài khoản</th>
              <th className="px-4 py-2.5 font-medium">Vai trò</th>
              <th className="px-4 py-2.5 font-medium">Hạn dùng</th>
              <th className="px-4 py-2.5 font-medium"></th>
              <th className="px-4 py-2.5 font-medium"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {users.map((user) => {
              const expired = isExpired(user);
              return (
                <tr key={user.id}>
                  <td className="px-4 py-2.5 font-medium text-foreground">{user.username}</td>
                  <td className="px-4 py-2.5 text-muted-foreground">{ROLE_LABELS[user.role]}</td>
                  <td className="px-4 py-2.5">
                    {user.expires_at ? (
                      <span className={expired ? "font-medium text-red-600" : "text-muted-foreground"}>
                        {expired ? "Hết hạn: " : "Đến "}
                        {new Date(user.expires_at).toLocaleDateString("vi-VN")}
                      </span>
                    ) : (
                      <span className="text-muted-foreground">Vô hạn</span>
                    )}
                  </td>
                  <td className="px-4 py-2.5">
                    <RenewUserForm id={user.id} />
                  </td>
                  <td className="px-4 py-2.5 text-right">
                    <DeleteUserButton id={user.id} username={user.username} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
