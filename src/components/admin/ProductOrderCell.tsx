"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

/** The product's display order, editable right in the products list. Lower shows first in the shop. */
export default function ProductOrderCell({ id, value }: { id: string; value: number }) {
  const router = useRouter();
  const [text, setText] = useState(String(value));
  const [state, setState] = useState<"idle" | "saving" | "saved" | "error">("idle");

  async function save() {
    const n = Number(text);
    if (text.trim() === "" || !Number.isInteger(n) || n < 0 || n > 9999) {
      setText(String(value));
      setState("error");
      return;
    }
    if (n === value) return setState("idle");
    setState("saving");
    const res = await fetch(`/api/admin/products/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ sortOrder: n }) });
    if (!res.ok) {
      setText(String(value));
      return setState("error");
    }
    setState("saved");
    router.refresh(); // the list is shown in shop order, so it reorders
  }

  return (
    <div className="w-20">
      <input
        type="number"
        min={0}
        max={9999}
        inputMode="numeric"
        aria-label="Display order (lower shows first)"
        className={`input !px-2 !py-1.5 text-center ${state === "error" ? "!border-berry" : ""}`}
        value={text}
        onChange={(e) => { setText(e.target.value); setState("idle"); }}
        onBlur={save}
        onKeyDown={(e) => { if (e.key === "Enter") (e.target as HTMLInputElement).blur(); }}
      />
      <p role="status" className={`mt-0.5 h-3 text-center text-[0.65rem] ${state === "error" ? "text-berry" : "text-emerald-700"}`}>
        {state === "saving" ? "Saving…" : state === "saved" ? "Saved" : state === "error" ? "Use 0 to 9999" : ""}
      </p>
    </div>
  );
}
