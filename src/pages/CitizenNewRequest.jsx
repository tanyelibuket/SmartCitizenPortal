import React, { useState } from "react";
import { Input } from "../components/ui/Input.jsx";
import { Select } from "../components/ui/Select.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Card } from "../components/ui/Card.jsx";

export default function CitizenNewRequest() {
  const [form, setForm] = useState({
    category: "",
    location: "",
    description: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success
  const [preview, setPreview] = useState(null);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setPreview((prev) => ({
      ...(prev || {}),
      [e.target.name]: e.target.value,
    }));
  }

  function validate() {
    const next = {};
    if (!form.category) next.category = "Category is required.";
    if (!form.location) next.location = "Location is required.";
    if (!form.description) next.description = "Description is required.";
    if (form.description && form.description.length < 10) {
      next.description = "Please provide a bit more detail (at least 10 characters).";
    }
    return next;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length > 0) return;
    setStatus("loading");

    setTimeout(() => {
      setStatus("success");
    }, 900);
  }

  return (
    <div className="grid gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,1.2fr)] items-start">
      <div className="rounded-2xl bg-white shadow-sm border border-slate-200 p-6">
        <h1 className="text-xl font-semibold mb-1">Create New Request</h1>
        <p className="text-sm text-slate-500 mb-6">
          Please describe the issue so municipal services can respond.
        </p>
        <form onSubmit={handleSubmit}>
          <Select
            label="Category"
            name="category"
            value={form.category}
            onChange={handleChange}
            error={errors.category}
          >
            <option value="">Select category (Cleaning, Transport...)</option>
            <option value="Cleaning">Cleaning</option>
            <option value="Transport">Transport</option>
            <option value="Environment">Environment</option>
          </Select>
          <Input
            label="Location"
            name="location"
            placeholder="Kadıköy / Osmanaga Mh."
            value={form.location}
            onChange={handleChange}
            error={errors.location}
          />
          <label className="block text-sm mb-4">
            <span className="block mb-1 font-medium text-slate-800">Description</span>
            <textarea
              name="description"
              rows={4}
              className={
                "w-full rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 " +
                (errors.description ? "border-red-500" : "border-slate-300")
              }
              placeholder="Example: Trash not collected for 3 days, smell in the street..."
              value={form.description}
              onChange={handleChange}
            />
            {errors.description && (
              <span className="mt-1 block text-xs text-red-600">{errors.description}</span>
            )}
          </label>

          <div className="mb-6">
            <span className="block mb-1 text-sm font-medium text-slate-800">
              Upload Photo (optional)
            </span>
            <div className="border-2 border-dashed border-slate-300 rounded-xl px-4 py-6 text-center text-sm text-slate-500">
              <p className="font-medium mb-1">Upload up to 3 photos</p>
              <p className="text-xs mb-3">Drag and drop or click to select files.</p>
              <Button
                type="button"
                variant="secondary"
                onClick={() => alert("File picker not implemented in this prototype.")}
              >
                Add image
              </Button>
            </div>
          </div>

          {status === "success" && (
            <p className="mb-3 rounded-md bg-green-50 px-3 py-2 text-xs text-green-800">
              Your request has been submitted successfully. A request ID will be generated.
            </p>
          )}

          <Button type="submit" className="w-full" disabled={status === "loading"}>
            {status === "loading" ? "Submitting..." : "Submit Request"}
          </Button>
        </form>
      </div>

      <Card title="Request Preview" className="mt-4 md:mt-0">
        {preview ? (
          <div className="space-y-1 text-sm">
            <p>
              <span className="font-semibold">Category:</span> {preview.category || "—"}
            </p>
            <p>
              <span className="font-semibold">Location:</span> {preview.location || "—"}
            </p>
            <p>
              <span className="font-semibold">Description:</span>{" "}
              {preview.description || "—"}
            </p>
            <p className="mt-3 text-xs text-slate-500">
              A request ID will be generated after submission.
            </p>
          </div>
        ) : (
          <p className="text-sm text-slate-500">
            Start filling the form to see a live preview of your request.
          </p>
        )}
      </Card>
    </div>
  );
}
