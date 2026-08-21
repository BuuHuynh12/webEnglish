"use client";

import { useActionState } from "react";
import { createUserAction, type ActionState } from "./actions";

const initialState: ActionState = {};

export default function CreateUserForm() {
  const [state, formAction, pending] = useActionState(createUserAction, initialState);

  return (
    <form
      action={formAction}
      className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-4 sm:flex-row sm:items-end sm:gap-3"
    >
      <div className="flex flex-1 flex-col gap-1.5">
        <label htmlFor="username" className="text-xs font-medium text-muted-foreground">
          Tài khoản
        </label>
        <input
          id="username"
          name="username"
          type="text"
          required
          className="rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
        />
      </div>
      <div className="flex flex-1 flex-col gap-1.5">
        <label htmlFor="password" className="text-xs font-medium text-muted-foreground">
          Mật khẩu
        </label>
        <input
          id="password"
          name="password"
          type="text"
          required
          minLength={6}
          className="rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="role" className="text-xs font-medium text-muted-foreground">
          Vai trò
        </label>
        <select
          id="role"
          name="role"
          className="rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
        >
          <option value="student">Học viên</option>
          <option value="admin">Admin</option>
        </select>
      </div>
      <div className="flex w-32 flex-col gap-1.5">
        <label htmlFor="expiresInDays" className="text-xs font-medium text-muted-foreground">
          Số ngày dùng
        </label>
        <input
          id="expiresInDays"
          name="expiresInDays"
          type="number"
          min={1}
          placeholder="30 (để trống = vô hạn)"
          defaultValue={30}
          className="rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
        />
      </div>
      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary-hover disabled:opacity-50"
      >
        {pending ? "Đang thêm..." : "Thêm tài khoản"}
      </button>
      {state.error && <p className="text-sm text-red-600 sm:basis-full">{state.error}</p>}
    </form>
  );
}
