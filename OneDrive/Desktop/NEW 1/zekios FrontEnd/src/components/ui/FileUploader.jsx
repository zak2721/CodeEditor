// @ts-nocheck
import { useRef, useState } from "react";
import { UploadCloud, X, FileText } from "lucide-react";
import { clsx } from "clsx";

export default function FileUploader({ accept = ".pdf", maxSizeMB = 10, onChange, value }) {
  const [error, setError] = useState("");
  const [file, setFile] = useState(value || null);
  const [drag, setDrag] = useState(false);
  const inputRef = useRef(null);

  const pick = (f) => {
    setError("");
    if (!f) return;
    if (accept && !accept.split(",").some(ext => f.name.toLowerCase().endsWith(ext.trim().replace(".", "")) || f.type.includes(ext.replace(".", "")))) {
      // loose check
    }
    if (f.size > maxSizeMB * 1024 * 1024) { setError(`Max ${maxSizeMB}MB`); return; }
    setFile(f);
    onChange?.(f);
  };

  return (
    <div>
      <div
        onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => { e.preventDefault(); setDrag(false); pick(e.dataTransfer.files?.[0]); }}
        onClick={() => inputRef.current?.click()}
        className={clsx("border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition",
          drag ? "border-primary bg-primary-soft" : "border-border bg-muted/40 hover:bg-muted")}
      >
        <input ref={inputRef} type="file" accept={accept} hidden
          onChange={(e) => pick(e.target.files?.[0])} />
        {file ? (
          <div className="flex items-center justify-center gap-2 text-sm">
            <FileText className="w-5 h-5 text-primary" />
            <span className="font-medium">{file.name}</span>
            <span className="text-muted-foreground">({(file.size / 1024 / 1024).toFixed(2)} MB)</span>
            <button onClick={(e) => { e.stopPropagation(); setFile(null); onChange?.(null); }}
              className="ml-2 p-1 rounded hover:bg-card"><X className="w-4 h-4" /></button>
          </div>
        ) : (
          <div className="text-sm text-muted-foreground flex flex-col items-center gap-2">
            <UploadCloud className="w-8 h-8 text-primary" />
            <p><span className="font-medium text-foreground">Click to upload</span> or drag &amp; drop</p>
            <p className="text-xs">{accept} · max {maxSizeMB}MB</p>
          </div>
        )}
      </div>
      {error && <p className="text-xs text-destructive mt-1">{error}</p>}
    </div>
  );
}
