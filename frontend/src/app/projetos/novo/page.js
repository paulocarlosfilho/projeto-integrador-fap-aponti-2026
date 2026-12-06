"use client";
// Tela 3: Novo Projeto
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { slugify } from "@/lib/utils";

const FIELDS = [
  ["name", "Nome do Projeto", "API Clientes"],
  ["repo", "Repositório GitHub", "organizacao/repositorio"],
  ["branch", "Branch de Deploy", "main"],
  ["wf", "Arquivo de Workflow", "deploy.yml"],
  ["port", "Porta Interna do Container", "3000 ou 8080"],
];

export default function NovoProjetoPage() {
  const { apps, addApp, deploy } = useApp();
  const router = useRouter();
  const [v, setV] = useState({ name: "", repo: "", branch: "main", wf: "deploy.yml", port: "" });
  const [envs, setEnvs] = useState([{ k: "", v: "" }]);
  const [er, setEr] = useState({});
  const slug = slugify(v.name);

  const setEnv = (i, key, val) => setEnvs((l) => l.map((e, j) => (j === i ? { ...e, [key]: val } : e)));
  const rmEnv = (i) => setEnvs((l) => (l.length > 1 ? l.filter((_, j) => j !== i) : [{ k: "", v: "" }]));

  function submit(e) {
    e.preventDefault();
    const mode = e.nativeEvent.submitter?.value;
    const x = {};
    if (!v.name.trim()) x.name = "Informe o nome do projeto.";
    else if (!slug || apps.some((a) => a.slug === slug)) x.name = "Escolha um nome que ainda não exista.";
    if (!/^[\w.-]+\/[\w.-]+$/.test(v.repo.trim())) x.repo = "Use o formato organizacao/repositorio.";
    if (!v.branch.trim()) x.branch = "Informe a branch.";
    if (!/^[\w.-]+\.ya?ml$/.test(v.wf.trim())) x.wf = "Informe o arquivo, por exemplo deploy.yml.";
    const pt = +v.port;
    if (!(pt >= 1 && pt <= 65535)) x.port = "Informe uma porta entre 1 e 65535.";
    setEr(x);
    if (Object.keys(x).length) return;

    const app = addApp({ name: v.name.trim(), slug, repo: v.repo.trim(), branch: v.branch.trim(), wf: v.wf.trim(), internalPort: pt });
    if (!app) {
      setEr({ form: "Faixa de portas esgotada (4000 a 4020)." });
      return;
    }
    if (mode === "deploy") deploy(slug);
    router.push(`/projetos/${slug}`);
  }

  return (
    <>
      <Link href="/projetos" className="font-semibold text-[#8fa3ff] hover:underline">← Projetos</Link>
      <h1 className="mb-5 mt-2.5 text-2xl font-extrabold tracking-tight">Novo Projeto</h1>
      <form onSubmit={submit} noValidate>
        <section className="card">
          <h2 className="text-base font-bold">1. Configuração do Repositório</h2>
          <div className="mt-4 grid gap-x-[18px] md:grid-cols-2">
            {FIELDS.map(([id, label, ph]) => (
              <div key={id} className="mb-4">
                <label className="lbl" htmlFor={id}>{label} *</label>
                <input id={id} className="inp" placeholder={ph} value={v[id]} inputMode={id === "port" ? "numeric" : undefined} onChange={(e) => setV({ ...v, [id]: e.target.value })} />
                <p className="err">{er[id]}</p>
                {id === "name" && <p className="hint">Slug gerado: <b>{slug || "—"}</b></p>}
                {id === "port" && <p className="hint">A porta externa (4000 a 4020) é alocada automaticamente.</p>}
              </div>
            ))}
          </div>
        </section>

        <section className="card mt-4">
          <h2 className="text-base font-bold">2. Variáveis de Ambiente Iniciais <span className="font-medium text-mu">(opcional)</span></h2>
          <div className="mt-3.5">
            {envs.map((e, i) => (
              <div key={i} className="mb-2.5 grid gap-2.5 md:grid-cols-[1fr_1fr_auto]">
                <input className="inp" aria-label="Chave" placeholder="CHAVE" autoComplete="off" value={e.k} onChange={(ev) => setEnv(i, "k", ev.target.value)} />
                <input className="inp" type="password" aria-label="Valor" placeholder="VALOR" autoComplete="off" value={e.v} onChange={(ev) => setEnv(i, "v", ev.target.value)} />
                <button type="button" className="btn btn-s" aria-label="Remover variável" onClick={() => rmEnv(i)}>Remover</button>
              </div>
            ))}
          </div>
          <button type="button" className="btn btn-s" onClick={() => setEnvs([...envs, { k: "", v: "" }])}>+ Adicionar Variável</button>
        </section>

        <p role="alert" className="err mt-3">{er.form}</p>
        <div className="mt-4 flex flex-wrap justify-end gap-2">
          <button className="btn" value="save">Salvar Projeto</button>
          <button className="btn btn-p" value="deploy">Salvar e Fazer Deploy</button>
        </div>
      </form>
    </>
  );
}
