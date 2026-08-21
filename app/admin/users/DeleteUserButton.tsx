"use client";

import { deleteUserAction } from "./actions";

export default function DeleteUserButton({ id, username }: { id: number; username: string }) {
  return (
    <form
      action={deleteUserAction}
      onSubmit={(e) => {
        if (!confirm(`Xoá tài khoản "${username}"?`)) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="text-sm font-medium text-red-600 hover:underline">
        Xoá
      </button>
    </form>
  );
}
