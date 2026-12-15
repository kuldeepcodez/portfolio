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

  return <p>{count.toLocaleString("en-IN")} visits</p>;
}
