"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function ExpandableMessage({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <div
        className={`overflow-hidden transition-[max-height] duration-700 ease-in-out ${open ? "max-h-[200rem]" : "max-h-0"}`}
      >
        <div className="pt-5">{children}</div>
      </div>
      <button
        onClick={() => setOpen((v) => !v)}
        className="mx-auto mt-6 flex items-center gap-1.5 rounded-full bg-navy/5 px-5 py-2.5 text-sm font-semibold text-navy transition hover:bg-navy/10"
      >
        {open ? "Show less" : "Read full message"}
        <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
    </div>
  );
}
