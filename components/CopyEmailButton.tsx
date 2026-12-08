"use client";

import { useEffect, useRef, useState } from "react";

export function CopyEmailButton({ email }: { email: string }) {
  const [label, setLabel] = useState("Copy email");
  const resetTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setLabel("Copied ✓");
    } catch {
      setLabel("Select the address above");
    }
    clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setLabel("Copy email"), 2200);
  }

  return (
    <button
      className="btn mag"
      id="copy"
      type="button"
      onClick={copyEmail}
      aria-live="polite"
    >
      {label}
    </button>
  );
}
