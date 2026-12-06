export default function StatCard({ label, value, color = "#ff6a3d" }) {
  return (
    <div className="card relative overflow-hidden">
      <small className="font-semibold text-mu">{label}</small>
      <b className="mt-1.5 block text-[26px] font-extrabold tabular-nums">{value}</b>
      <i className="absolute inset-x-0 bottom-0 h-[3px]" style={{ background: `linear-gradient(90deg,${color},transparent)` }} />
    </div>
  );
}
