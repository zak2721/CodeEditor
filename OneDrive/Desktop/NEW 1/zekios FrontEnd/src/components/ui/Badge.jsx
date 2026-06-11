// @ts-nocheck
import { statusColor } from "../../utils/statusColor";
import { clsx } from "clsx";

export default function Badge({ status, children, className }) {
  const label = children || status;
  return (
    <span className={clsx("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium", statusColor(status), className)}>
      {label}
    </span>
  );
}
