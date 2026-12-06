"use client";
// Tela 2: Listagem de Projetos
import { useState } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { isBusy } from "@/lib/data";
import StatCard from "@/components/StatCard";
import StatusPill from "@/components/StatusPill";
import Address from "@/components/Address";

export default function ProjetosPage() {
  const { apps, deploy } = useApp();
  const [q, setQ] = useState("");
  const [f, setF] = useState("all");

  const list = apps.filter(
    (a) => a.name.toLowerCase().includes(q.toLowerCase()) && (f === "all" || (f === "online" ? a.st === "online" : f === "run" ? isBusy(a) : a.st === "error"))
  );
  const n = (fn) => apps.filter(fn).length;

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold tracking-tight">Projetos</h1>
        <div className="flex flex-wrap items-center gap-2">
          <input className="inp w-52" aria-label="Buscar por nome" placeholder="Buscar por nome" value={q} onChange={(e) => setQ(e.target.value)} />
          <select className="inp w-40" aria-label="Filtrar por status" value={f} onChange={(e) => setF(e.target.value)}>
            <option value="all">Todos</option>
            <option value="online">Online</option>
            <option value="run">Em andamento</option>
            <option value="error">Erro</option>
          </select>
          <Link href="/projetos/novo" className="btn btn-p inline-flex items-center">+ Novo Projeto</Link>
        </div>
      </div>

      <div className="mb-4 grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-3.5">
        <StatCard label="Projetos" value={apps.length} />
        <StatCard label="Online" value={n((a) => a.st === "online")} color="#34d399" />
        <StatCard label="Em andamento" value={n(isBusy)} color="#fbbf24" />
        <StatCard label="Com erro" value={n((a) => a.st === "error")} color="#f87171" />
      </div>

      {apps.length === 0 ? (
        <div className="card text-center">
          <p className="mb-4 text-mu">Nenhum projeto cadastrado ainda.</p>
          <Link href="/projetos/novo" className="btn btn-p inline-flex items-center">Cadastrar Primeiro Projeto</Link>
        </div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[780px] border-collapse">
            <thead>
              <tr><th>Projeto</th><th>Status Atual</th><th>Endereço de Acesso</th><th>Último Deploy</th><th>Ações Rápidas</th></tr>
            </thead>
            <tbody>
              {list.length === 0 && <tr><td colSpan={5} className="text-mu">Nenhum projeto encontrado.</td></tr>}
              {list.map((a) => (
                <tr key={a.slug}>
                  <td>
                    <Link href={`/projetos/${a.slug}`} className="text-sm font-bold">{a.name}</Link>
                    <small className="mt-0.5 block text-mu">{a.repo} • {a.branch}</small>
                  </td>
                  <td><StatusPill st={a.st} /></td>
                  <td><Address app={a} /></td>
                  <td>
                    {a.ver ? <>{a.ver}<small className="mt-0.5 block text-mu">{a.when}</small></> : <span className="text-mu">Nenhum deploy</span>}
                  </td>
                  <td>
                    <div className="flex flex-wrap gap-2">
                      <button className="btn btn-s" disabled={isBusy(a)} onClick={() => deploy(a.slug)}>Fazer Deploy</button>
                      <Link href={`/projetos/${a.slug}`} className="btn btn-s inline-flex items-center">Gerenciar</Link>
                      {a.st === "online" ? (
                        <a className="btn btn-s inline-flex items-center" href={`http://localhost:${a.port}`} target="_blank" rel="noopener noreferrer">Abrir App</a>
                      ) : (
                        <button className="btn btn-s" disabled>Abrir App</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
