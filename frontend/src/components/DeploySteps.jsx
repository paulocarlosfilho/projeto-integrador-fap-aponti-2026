import { STEPS } from "@/lib/data";

const box = { done: "border-ok/50 text-slate-100", cur: "border-o2 text-slate-100", bad: "border-er text-slate-100", none: "border-line text-mu" };
const dot = {
  done: "bg-ok text-[#06241a]",
  cur: "bg-o2 text-[#14100a] animate-pulse motion-reduce:animate-none",
  bad: "bg-er text-[#2a0a0a]",
  none: "bg-white/10 text-slate-100",
};

function stateOf(a, i) {
  if (a.st === "online") return "done";
  if (a.st === "error") {
    const e = a.errStep ?? 1;
    return i < e ? "done" : i === e ? "bad" : "none";
  }
  if (a.step != null) return i < a.step ? "done" : i === a.step ? "cur" : "none";
  return "none";
}

export default function DeploySteps({ app }) {
  return (
    <ol className="mt-4 grid list-none gap-2.5 p-0 md:grid-cols-5">
      {STEPS.map((t, i) => {
        const s = stateOf(app, i);
        return (
          <li key={t} className={`flex flex-col gap-2 rounded-2xl border bg-white/[.03] p-3.5 text-xs ${box[s]}`}>
            <b className={`grid h-[26px] w-[26px] place-items-center rounded-full ${dot[s]}`}>{i + 1}</b>
            <span>{t}</span>
          </li>
        );
      })}
    </ol>
  );
}
