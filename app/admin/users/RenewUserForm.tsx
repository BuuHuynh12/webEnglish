"use client";

import { useState } from "react";
import { renewUserAction, clearExpiryAction } from "./actions";

export default function RenewUserForm({ id }: { id: number }) {
  const [days, setDays] = useState(30);

  return (
    <div className="flex items-center justify-end gap-2">
      <form action={renewUserAction} className="flex items-center gap-1.5">
        <input type="hidden" name="id" value={id} />
        <input
          type="number"
          name="days"
          min={1}
          value={days}
          onChange={(e) => setDays(Number(e.target.value))}
          className="w-16 rounded-md border border-border bg-background px-2 py-1 text-sm outline-none focus:border-primary"
        />
        <button type="submit" className="text-sm font-medium text-primary hover:underline">
          Gia hạn
        </button>
      </form>
      <form action={clearExpiryAction}>
        <input type="hidden" name="id" value={id} />
        <button type="submit" className="text-sm font-medium text-muted-foreground hover:underline">
          Vô hạn
        </button>
      </form>
    </div>
  );
}
