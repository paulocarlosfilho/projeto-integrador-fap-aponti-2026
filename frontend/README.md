# Terabits Deploy - Front (Next.js + React + Tailwind CSS)

Telas prontas: Login, Listagem de Projetos, Novo Projeto e Detalhes (Visão Geral).
Os dados são de exemplo (`src/lib/data.js`) e ainda não falam com a API Java.

## Como rodar
Precisa do Node.js 18.18 ou mais novo (`node -v`).

```
cd frontend
npm install
npm run dev
```
Abra http://localhost:3000

Para testar o build de produção: `npm run build` e depois `npm start`.

## Estrutura
```
frontend/
├── package.json  next.config.mjs  tailwind.config.js  postcss.config.js  jsconfig.json
└── src/
    ├── app/                      páginas (cada pasta é uma rota)
    │   ├── layout.js             estrutura geral e fonte
    │   ├── globals.css           estilos do Tailwind e componentes de classe
    │   ├── page.js               "/" leva para o login
    │   ├── login/page.js         Tela 1
    │   └── projetos/
    │       ├── layout.js         menu lateral (só com login)
    │       ├── page.js           Tela 2: listagem
    │       ├── novo/page.js      Tela 3: novo projeto
    │       └── [slug]/page.js    Tela 4: detalhes
    ├── components/               peças reutilizáveis
    ├── context/AppContext.js     usuário, projetos e simulação de deploy
    └── lib/                      dados de exemplo e funções de apoio
```

## Próximos passos
- Trocar os dados de `src/lib/data.js` e do `AppContext.js` por chamadas à API Java.
- Criar as abas Variáveis, Histórico, Logs e Configurações dentro de `src/app/projetos/[slug]/`.
