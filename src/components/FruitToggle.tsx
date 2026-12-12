"use client";

import { useEffect, useState } from "react";

type Fruit = "mango" | "grape";

// Mango or grapes? Switches the highlighter colour across the site and remembers it.
export function FruitToggle() {
  const [fruit, setFruit] = useState<Fruit>("mango");
  useEffect(() => {
    if (document.documentElement.dataset.fruit === "grape") setFruit("grape");
  }, []);
  const pick = (next: Fruit) => {
    setFruit(next);
    document.documentElement.dataset.fruit = next;
    try {
      localStorage.setItem("fruit", next);
    } catch {}
  };
  return (
    <div className="fruit" role="group" aria-label="Highlighter colour">
      <button type="button" aria-pressed={fruit === "mango"} onClick={() => pick("mango")}>
        Mango
      </button>
      <button type="button" aria-pressed={fruit === "grape"} onClick={() => pick("grape")}>
        Grapes
      </button>
    </div>
  );
}
