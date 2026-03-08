import React from "react";

export function TabButton({ active, onClick, icon, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex items-center gap-3 rounded-lg px-3 py-2 transition duration-200 ease-in-out select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-400 active:scale-[.99] cursor-pointer
        ${
          active
            ? "bg-blue-600 text-white shadow-sm"
            : "text-slate-700 hover:bg-slate-100 bg-transparent"
        }`}
    >
      <span className="flex items-center justify-center text-lg text-inherit">
        {icon}
      </span>

      <span className="text-sm sm:text-base font-medium truncate">{label}</span>
    </button>
  );
}
