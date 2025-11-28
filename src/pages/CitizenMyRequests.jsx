import React, { useMemo, useState } from "react";
import { mockRequests } from "../data/mockRequests.js";
import { StatusBadge } from "../components/ui/Badge.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Modal } from "../components/ui/Modal.jsx";

export default function CitizenMyRequests() {
  const [statusFilter, setStatusFilter] = useState("");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {
    return mockRequests.filter((r) => {
      const matchesStatus = statusFilter ? r.status === statusFilter : true;
      const matchesSearch = search
        ? r.id.toLowerCase().includes(search.toLowerCase())
        : true;
      return matchesStatus && matchesSearch;
    });
  }, [statusFilter, search]);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold mb-1">My Requests</h1>
          <p className="text-sm text-slate-500">
            Track the status of your submitted requests.
          </p>
        </div>
        <Button
          variant="primary"
          onClick={() => (window.location.href = "/citizen/new")}
        >
          + New Request
        </Button>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-4">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="w-full md:w-56 rounded-md border border-slate-300 px-3 py-2 text-sm"
        >
          <option value="">All statuses</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
        <input
          type="text"
          placeholder="Search by Request ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      <div className="overflow-x-auto rounded-2xl bg-white border border-slate-200 shadow-sm">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-left text-xs font-semibold text-slate-500">
              <th className="px-6 py-3">Request ID</th>
              <th className="px-6 py-3">Category</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-6 text-center text-sm text-slate-500">
                  You have no requests matching this filter.
                </td>
              </tr>
            )}
            {filtered.map((r) => (
              <tr key={r.id} className="border-t border-slate-100">
                <td className="px-6 py-3">{r.id}</td>
                <td className="px-6 py-3">{r.category}</td>
                <td className="px-6 py-3">
                  <StatusBadge status={r.status} />
                </td>
                <td className="px-6 py-3">
                  {new Date(r.date).toLocaleDateString("en-GB")}
                </td>
                <td className="px-6 py-3 text-right">
                  <Button
                    variant="secondary"
                    className="text-xs"
                    onClick={() => setSelected(r)}
                  >
                    View Details
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        open={!!selected}
        title={selected ? `Request Details — ${selected.id}` : ""}
        onClose={() => setSelected(null)}
        footer={
          <Button variant="secondary" onClick={() => setSelected(null)}>
            Close
          </Button>
        }
      >
        {selected && (
          <div className="space-y-1 text-sm">
            <p>
              <span className="font-semibold">Category:</span> {selected.category}
            </p>
            <p>
              <span className="font-semibold">Location:</span> {selected.location}
            </p>
            <p>
              <span className="font-semibold">Description:</span>{" "}
              {selected.description}
            </p>
            <p>
              <span className="font-semibold">Status:</span>{" "}
              <StatusBadge status={selected.status} />
            </p>
            <p>
              <span className="font-semibold">Assigned Department:</span>{" "}
              {selected.assignedDepartment}
            </p>
            <p className="mt-3 text-xs text-slate-500">
              Updates and timelines will be visible here in a future version.
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
}
