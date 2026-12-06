"use client";
// Tela 4: Detalhes do Projeto (aba Visão Geral)
import Link from "next/link";
import { useParams } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { STATUS, isBusy } from "@/lib/data";
import StatCard from "@/components/StatCard";
import StatusPill from "@/components/StatusPill";
import Address from "@/components/Address";
import DeploySteps from "@/components/DeploySteps";

const TABS = ["Visão Geral", "Variáveis", "Histórico", "Logs", "Configurações"];

export default function DetalhesPage() {
  const { slug } = useParams();
  const { apps, deploy } = useApp();
  const a = apps.find((x) => x.slug === slug);

  if (!a) {
    return <p>Projeto não encontrado. <Link href="/projetos" className="font-semibold text-[#8fa3ff]">Voltar</Link></p>;
  }
  const [label, , color] = STATUS[a.st];

  return (
    <>
      <Link href="/projetos" className="font-semibold text-[#8fa3ff] hover:underline">← Projetos</Link>
      <div className="mb-5 mt-2.5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">{a.name}</h1>
          <p className="mt-1 text-mu">{a.repo} • {a.branch}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <StatusPill st={a.st} />
          <Address app={a} />
          <button className="btn btn-p" disabled={isBusy(a)} onClick={() => deploy(a.slug)}>Fazer Deploy</button>
        </div>
      </div>

      <div className="my-4 flex gap-1 overflow-x-auto border-b border-line">
        {TABS.map((t, i) => (
          <span key={t} aria-current={i === 0 ? "page" : undefined} title={i === 0 ? undefined : "Próxima etapa"} className={`whitespace-nowrap px-4 py-3 font-semibold ${i === 0 ? "border-b-2 border-o2 text-o2" : "text-mu opacity-60"}`}>{t}</span>
        ))}
      </div>

      <div className="mb-4 grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-3.5">
        <StatCard label="Versão atual" value={a.ver || "—"} />
        <StatCard label="Porta externa" value={a.port} color="#4f6bff" />
        <StatCard label="Último deploy" value={a.when || "—"} color="#ffb23d" />
        <StatCard label="Status" value={label} color={color} />
      </div>

      <section className="card">
        <h2 className="text-base font-bold">Deploy atual</h2>
        <p className="mt-1 text-mu">{a.ver ? `${a.ver} • iniciado em ${a.when}` : "Nenhum deploy realizado ainda."}</p>
        <DeploySteps app={a} />
        <p className="hint">{isBusy(a) ? "A tela atualiza sozinha enquanto o deploy estiver em andamento." : "Clique em Fazer Deploy para iniciar uma nova publicação."}</p>
      </section>
    </>
  );
}
