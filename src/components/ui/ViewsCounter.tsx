"use client";

import { useEffect, useState } from "react";
import { personal } from "@/lib/data";

export function ViewsCounter() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    if (!personal.counterKey) return;

    fetch(`https://countapi.mileshilliard.com/api/v1/hit/${personal.counterKey}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch count");
        return res.json();
      })
      .then((data) => {
        if (typeof data.value === "number") {
          setCount(data.value);
        }
      })
      .catch((err) => {
        console.error("ViewsCounter error:", err);
      });
  }, []);

  if (count === null) return null;

  return (
    <div className="floating-left-views">
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ color: "var(--accent)", flexShrink: 0 }}
      >
        <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
      <span>{count} Views</span>
    </div>
  );
}
