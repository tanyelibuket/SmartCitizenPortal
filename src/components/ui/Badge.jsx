import React from "react";

export function StatusBadge({ status }) {
  const base = "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium";
  let style = "bg-slate-100 text-slate-700";
  if (status === "Pending") style = "bg-yellow-100 text-yellow-800";
  if (status === "In Progress") style = "bg-blue-100 text-blue-800";
  if (status === "Completed") style = "bg-green-100 text-green-800";
  if (status === "Rejected") style = "bg-red-100 text-red-700";
  return <span className={base + " " + style}>{status}</span>;
}
