import type { Status as S } from "@/lib/engineering";
export default function Status({ status }: { status: S }) {
  return <span className={`e-status e-status--${status.tone}`}>{status.label}</span>;
}
