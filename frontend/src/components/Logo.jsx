import { BRAND } from "@/lib/data";

export default function Logo() {
  return (
    <div className="flex items-center gap-2.5 px-2 pb-4 text-[17px] font-extrabold">
      <span className="grid h-[34px] w-[34px] place-items-center rounded-[10px] bg-gradient-to-br from-o1 to-o2">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#14100a" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 19V6M6 11l6-6 6 6" />
        </svg>
      </span>
      {BRAND}
    </div>
  );
}
