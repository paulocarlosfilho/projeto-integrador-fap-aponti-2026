import { STATUS } from "@/lib/data";

export default function StatusPill({ st }) {
  const [text, cls] = STATUS[st];
  return <span className={`pill ${cls}`}>{text}</span>;
}
