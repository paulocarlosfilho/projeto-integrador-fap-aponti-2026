"use client";
// Guarda o usuário logado, a lista de projetos e a simulação de deploy.
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { initialApps, isBusy, nowLabel } from "@/lib/data";

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [apps, setApps] = useState(initialApps);
  const appsRef = useRef(apps);
  const seq = useRef(13);
  const timers = useRef({});
  appsRef.current = apps;

  useEffect(() => () => Object.values(timers.current).forEach(clearInterval), []);

  const patch = (slug, p) => setApps((l) => l.map((a) => (a.slug === slug ? { ...a, ...p } : a)));
  const login = (email) => setUser(email.split("@")[0]);
  const logout = () => setUser(null);

  // Aloca a primeira porta livre entre 4000 e 4020 (devolve null se acabou).
  function addApp(d) {
    let port = 4000;
    while (appsRef.current.some((a) => a.port === port)) port++;
    if (port > 4020) return null;
    const app = { ...d, port, st: "none", ver: "", when: "" };
    appsRef.current = [...appsRef.current, app];
    setApps((l) => [...l, app]);
    return app;
  }

  // Simula as etapas: Em fila > Buildando > Publicando > Online.
  function deploy(slug) {
    const a = appsRef.current.find((x) => x.slug === slug);
    if (!a || isBusy(a)) return;
    patch(slug, { st: "queued", step: 0, ver: "deploy-" + seq.current++, when: nowLabel() });
    let step = 0;
    clearInterval(timers.current[slug]);
    timers.current[slug] = setInterval(() => {
      step++;
      if (step >= 4) {
        clearInterval(timers.current[slug]);
        patch(slug, { st: "online", step: null });
      } else {
        patch(slug, { step, st: step < 3 ? "building" : "publishing" });
      }
    }, 1600);
  }

  return <Ctx.Provider value={{ user, login, logout, apps, addApp, deploy }}>{children}</Ctx.Provider>;
}
