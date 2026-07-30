import { ShieldCheck } from "lucide-react";
import Link from "next/link";
import React from "react";

export default function Brand() {
  return (
    <Link
      href="/"
      aria-label="Sh...Text - Home"
      className="flex items-center gap-2.5 font-semibold text-lg tracking-tight shrink-0 transition-opacity hover:opacity-80"
    >
      <div className="p-1.5 bg-primary text-primary-foreground rounded-full shadow-xs">
        <ShieldCheck className="h-4 w-4" />
      </div>
      <span className="sr-only">Sh...Text</span>
      <span className="font-bold sm:inline hidden text-base sm:text-lg" aria-hidden="true">
        Sh...TEXT
      </span>
    </Link>
  );
}
