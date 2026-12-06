"use client";
// Menu lateral + proteção: sem login, volta para /login.
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useApp } from "@/context/AppContext";
import Logo from "./Logo";

export default function AppShell({ children }) {
  const { user, logout } = useApp();
  const router = useRouter();
  useEffect(() => {
    if (!user) router.replace("/login");
  }, [user, router]);
  if (!user) return null;

  return (
    <div className="grid min-h-screen md:grid-cols-[230px_1fr]">
      <aside className="flex flex-wrap items-center gap-1.5 border-b border-line bg-white/[.02] p-4 md:flex-col md:items-stretch md:border-b-0 md:border-r md:px-4 md:py-6">
        <Logo />
        <Link href="/projetos" aria-current="page" className="flex items-center gap-2.5 rounded-xl bg-o1/15 px-3 py-2.5 font-semibold text-o2">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <rect x="3" y="3" width="7" height="7" rx="2" /><rect x="14" y="3" width="7" height="7" rx="2" />
            <rect x="3" y="14" width="7" height="7" rx="2" /><rect x="14" y="14" width="7" height="7" rx="2" />
          </svg>
          Projetos
        </Link>
        <div className="ml-auto flex items-center gap-2.5 p-2 md:ml-0 md:mt-auto">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-[#4f6bff] to-o1 font-bold">
            {user[0].toUpperCase()}
          </span>
          <div>
            <b>{user}</b>
            <br />
            <button onClick={() => { logout(); router.push("/login"); }} className="cursor-pointer font-semibold text-[#8fa3ff]">Sair</button>
          </div>
        </div>
      </aside>
      <main className="min-w-0 p-4 md:p-7">{children}</main>
    </div>
  );
}
