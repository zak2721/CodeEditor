// @ts-nocheck
import { useState } from "react";
import Input from "../ui/Input";
import Button from "../ui/Button";
import FileUploader from "../ui/FileUploader";

const DEPARTMENTS = ["Computer Science", "Engineering", "Business", "Design", "Medicine", "Science"];

export default function ProposalForm({ onSubmit, isLoading }) {
  const [form, setForm] = useState({ title: "", department: "", description: "" });
  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (!form.title.trim()) err.title = "Required";
    if (!form.department) err.department = "Required";
    if (form.description.trim().length < 100) err.description = "Min 100 characters";
    if (!file) err.file = "PDF required";
    setErrors(err);
    if (Object.keys(err).length) return;
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    fd.append("pdf", file);
    onSubmit(fd);
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <Input label="Innovation Title" name="title" value={form.title} onChange={set("title")} error={errors.title} required />
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium">Department <span className="text-destructive">*</span></label>
        <select value={form.department} onChange={set("department")}
          className="px-3 py-2 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring">
          <option value="">Select department</option>
          {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
        </select>
        {errors.department && <p className="text-xs text-destructive">{errors.department}</p>}
      </div>
      <Input label="Description" type="textarea" name="description" value={form.description}
        onChange={set("description")} error={errors.description} required
        placeholder="Describe your innovation (min 100 chars)…" rows={6} />
      <div>
        <label className="text-sm font-medium block mb-1.5">Proposal PDF <span className="text-destructive">*</span></label>
        <FileUploader accept=".pdf" maxSizeMB={10} onChange={setFile} />
        {errors.file && <p className="text-xs text-destructive mt-1">{errors.file}</p>}
      </div>
      <Button type="submit" variant="primary" loading={isLoading}>Submit Proposal</Button>
    </form>
  );
}
