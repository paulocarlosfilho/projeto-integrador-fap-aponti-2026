// Dados fixos e de exemplo. Depois, os projetos virão da API Java.
export const BRAND = "Terabits Deploy";

// [texto na tela, classe de cor, cor em hexadecimal]
export const STATUS = {
  none: ["Não publicado", "text-mu", "#9aa5b8"],
  queued: ["Em fila", "text-go", "#fbbf24"],
  building: ["Buildando", "text-go", "#fbbf24"],
  publishing: ["Publicando", "text-go", "#fbbf24"],
  online: ["Online", "text-ok", "#34d399"],
  error: ["Erro", "text-er", "#f87171"],
};

export const STEPS = [
  "Pipeline disparada",
  "Build e testes no GitHub",
  "Imagem publicada no GHCR",
  "Publicação via SSH na VPS local",
  "Aplicação Online",
];

export const isBusy = (a) => ["queued", "building", "publishing"].includes(a.st);

export const nowLabel = () =>
  new Date().toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }).replace(",", "");

export const initialApps = [
  { name: "API Clientes", slug: "api-clientes", repo: "terabits/api-clientes", branch: "main", port: 4000, st: "online", ver: "deploy-12", when: "28/11 14:32" },
  { name: "Site Institucional", slug: "site-institucional", repo: "terabits/site", branch: "main", port: 4001, st: "building", step: 1, ver: "deploy-3", when: "28/11 14:50" },
  { name: "Painel de Vendas", slug: "painel-vendas", repo: "terabits/painel", branch: "main", port: 4002, st: "error", errStep: 1, ver: "deploy-7", when: "27/11 18:05" },
];
