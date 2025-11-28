import React from "react";

export function Card({ title, children, className = "" }) {
  return (
    <div className={"rounded-xl bg-white shadow-sm border border-slate-200 " + className}>
      {title && (
        <div className="border-b border-slate-200 px-6 py-4 text-sm font-semibold text-slate-900">
          {title}
        </div>
      )}
      <div className="px-6 py-4 text-sm text-slate-800">{children}</div>
    </div>
  );
}
