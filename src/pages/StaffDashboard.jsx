import React, { useMemo, useState } from "react";
import { mockRequests } from "../data/mockRequests.js";
import { StatusBadge } from "../components/ui/Badge.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Modal } from "../components/ui/Modal.jsx";

export default function StaffDashboard() {
  const [filters, setFilters] = useState({
    category: "",
    district: "",
    priority: "",
  });
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {
    return mockRequests.filter((r) => {
      const matchesCategory = filters.category
        ? r.category === filters.category
        : true;
      const matchesPriority = filters.priority ? r.priority === filters.priority : true;
      const matchesDistrict = filters.district
        ? r.location.toLowerCase().includes(filters.district.toLowerCase())
        : true;
      return matchesCategory && matchesPriority && matchesDistrict;
    });
  }, [filters]);

  function handleFilterChange(e) {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  }

  return (
    <div className="grid gap-8 md:grid-cols-[260px_minmax(0,1fr)] items-start">
      <aside className="rounded-2xl bg-white border border-slate-200 shadow-sm p-6 text-sm">
        <h2 className="font-semibold mb-4">Filters</h2>
        <div className="space-y-3">
          <div>
            <label className="block mb-1 text-xs font-medium text-slate-700">
              Category
            </label>
            <select
              name="category"
              value={filters.category}
              onChange={handleFilterChange}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="">All</option>
              <option value="Cleaning">Cleaning</option>
              <option value="Transport">Transport</option>
              <option value="Environment">Environment</option>
            </select>
          </div>
          <div>
            <label className="block mb-1 text-xs font-medium text-slate-700">
              District
            </label>
            <input
              name="district"
              value={filters.district}
              onChange={handleFilterChange}
              placeholder="Kadıköy, Beşiktaş..."
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block mb-1 text-xs font-medium text-slate-700">
              Priority
            </label>
            <select
              name="priority"
              value={filters.priority}
              onChange={handleFilterChange}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="">All</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
        </div>
        <Button
          variant="primary"
          className="w-full mt-5"
          onClick={() => {}}
        >
          Apply Filters
        </Button>
      </aside>

      <section>
        <header className="mb-4">
          <h1 className="text-xl font-semibold mb-1">Incoming Requests</h1>
          <p className="text-sm text-slate-500">
            Review, assign and close active citizen requests.
          </p>
        </header>

        <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
          <div className="rounded-xl bg-white border border-slate-200 px-4 py-3">
            <p className="text-xs text-slate-500 mb-1">New Today</p>
            <p className="text-xl font-semibold">12</p>
          </div>
          <div className="rounded-xl bg-white border border-slate-200 px-4 py-3">
            <p className="text-xs text-slate-500 mb-1">In Progress</p>
            <p className="text-xl font-semibold">5</p>
          </div>
          <div className="rounded-xl bg-white border border-slate-200 px-4 py-3">
            <p className="text-xs text-slate-500 mb-1">Completed (24h)</p>
            <p className="text-xl font-semibold">37</p>
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl bg-white border border-slate-200 shadow-sm">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-left text-xs font-semibold text-slate-500">
                <th className="px-6 py-3">ID</th>
                <th className="px-6 py-3">Category</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Assigned Dept.</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-6 text-center text-sm text-slate-500"
                  >
                    No requests match the current filters.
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
                  <td className="px-6 py-3">{r.assignedDepartment}</td>
                  <td className="px-6 py-3 text-right space-x-2">
                    <Button
                      variant="primary"
                      className="text-xs"
                      onClick={() => setSelected(r)}
                    >
                      Approve
                    </Button>
                    <Button
                      variant="secondary"
                      className="text-xs"
                      onClick={() => setSelected(r)}
                    >
                      Route
                    </Button>
                    <Button
                      variant="danger"
                      className="text-xs"
                      onClick={() => setSelected(r)}
                    >
                      Reject
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Modal
        open={!!selected}
        title={selected ? `Request Details — ${selected.id}` : ""}
        onClose={() => setSelected(null)}
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setSelected(null)}>
              Close
            </Button>
            <Button variant="primary" onClick={() => setSelected(null)}>
              Approve & Route
            </Button>
            <Button variant="danger" onClick={() => setSelected(null)}>
              Reject
            </Button>
          </div>
        }
      >
        {selected && (
          <div className="space-y-1 text-sm">
            <p>
              <span className="font-semibold">Citizen:</span> {selected.citizenName}
            </p>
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
              All actions are logged for auditing and accountability.
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
}
