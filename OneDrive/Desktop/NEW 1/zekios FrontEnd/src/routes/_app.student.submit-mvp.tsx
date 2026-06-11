// @ts-nocheck
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import FileUploader from "../components/ui/FileUploader";

export const Route = createFileRoute("/_app/student/submit-mvp")({
  component: SubmitMVP,
});

function SubmitMVP() {
  const [title, setTitle] = useState("Sustainable Campus Energy");
  const [image, setImage] = useState("");
  const [video, setVideo] = useState("");
  const [results, setResults] = useState("");
  const [pdf, setPdf] = useState(null);
  const [done, setDone] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!pdf && !image && !video) return alert("Provide at least one of PDF / image / video");
    setDone(true);
  };

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold mb-1">Submit MVP</h1>
      <p className="text-sm text-muted-foreground mb-6">Only accepted proposals can submit an MVP.</p>
      <form onSubmit={submit} className="bg-card rounded-lg border border-border shadow-card p-6 space-y-4">
        <Input label="Project title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <div>
          <label className="text-sm font-medium block mb-1.5">MVP PDF (optional)</label>
          <FileUploader accept=".pdf" maxSizeMB={20} onChange={setPdf} />
        </div>
        <Input label="Image URL (optional)" value={image} onChange={(e) => setImage(e.target.value)} placeholder="https://…" />
        <Input label="Video URL (optional)" value={video} onChange={(e) => setVideo(e.target.value)} placeholder="https://…" />
        <Input label="MVP Results Description" type="textarea" value={results} onChange={(e) => setResults(e.target.value)} required />
        <Button type="submit" variant="primary">Submit MVP</Button>
        {done && <p className="text-sm text-green-700">MVP submitted (mock).</p>}
      </form>
    </div>
  );
}
