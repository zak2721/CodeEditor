// @ts-nocheck
import { clsx } from "clsx";

export default function Input({ label, name, type = "text", value, onChange, error, placeholder, required, className, ...rest }) {
  return (
    <div className={clsx("flex flex-col gap-1.5", className)}>
      {label && (
        <label htmlFor={name} className="text-sm font-medium text-foreground">
          {label}{required && <span className="text-destructive ml-0.5">*</span>}
        </label>
      )}
      {type === "textarea" ? (
        <textarea
          id={name} name={name} value={value} onChange={onChange} placeholder={placeholder} required={required}
          className={clsx("w-full px-3 py-2 rounded-lg border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring min-h-[100px]",
            error ? "border-destructive" : "border-border")}
          {...rest}
        />
      ) : (
        <input
          id={name} name={name} type={type} value={value} onChange={onChange} placeholder={placeholder} required={required}
          className={clsx("w-full px-3 py-2 rounded-lg border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring",
            error ? "border-destructive" : "border-border")}
          {...rest}
        />
      )}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
