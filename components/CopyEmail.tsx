"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [msg, setMsg] = useState("Copy address");
  return (
    <button
      type="button"
      aria-live="polite"
      className="cursor-pointer border-2 border-ink px-4 py-2 font-bold hover:bg-ink hover:text-signal"
      onClick={() =>
        navigator.clipboard.writeText(email).then(
          () => setMsg("Copied"),
          () => setMsg("Couldn’t copy. Select it instead."),
        )
      }
    >
      {msg}
    </button>
  );
}
