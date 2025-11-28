import React from "react";

export function Select({ label, error, children, ...props }) {
  return (
    <label className="block text-sm mb-4">
      <span className="block mb-1 font-medium text-slate-800">{label}</span>
      <select
        className={
          "w-full rounded-md border px-3 py-2 text-sm outline-none bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 " +
          (error ? "border-red-500" : "border-slate-300")
        }
        {...props}
      >
        {children}
      </select>
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}
