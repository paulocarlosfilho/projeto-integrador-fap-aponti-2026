"use client";
// Tela 1: Login
import { useState } from "react";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo";
import { useApp } from "@/context/AppContext";

export default function LoginPage() {
  const { login } = useApp();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");

  function submit(e) {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email.trim()) || !pw) {
      setErr("E-mail ou senha inválidos.");
      return;
    }
    login(email.trim());
    router.push("/projetos");
  }

  return (
    <main className="grid min-h-screen place-items-center p-6">
      <form onSubmit={submit} noValidate className="card w-full max-w-[400px] p-8">
        <Logo />
        <h1 className="text-2xl font-extrabold tracking-tight">Entrar</h1>
        <p className="mb-5 mt-1.5 text-mu">Acesse o painel de deploys da equipe.</p>
        <div className="mb-4">
          <label className="lbl" htmlFor="em">E-mail</label>
          <input id="em" className="inp" type="email" autoComplete="username" placeholder="voce@terabits.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="mb-4">
          <label className="lbl" htmlFor="pw">Senha</label>
          <input id="pw" className="inp" type="password" autoComplete="current-password" placeholder="Sua senha" value={pw} onChange={(e) => setPw(e.target.value)} />
        </div>
        <p role="alert" className="err">{err}</p>
        <button className="btn btn-p mt-2 w-full">Entrar</button>
      </form>
    </main>
  );
}
