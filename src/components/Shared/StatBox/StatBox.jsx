import React from "react";

export default function StatBox({ label, value }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white px-4 py-3 text-center flex flex-col items-center justify-center min-w-24">
      <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
        {label}
      </p>

      <p className="mt-1 text-lg sm:text-2xl font-extrabold text-slate-900 leading-tight">
        {value ?? 0}
      </p>
    </div>
  );
}
