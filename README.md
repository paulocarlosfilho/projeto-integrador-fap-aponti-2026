# 🚀 Terabits Deploy Platform — PaaS & Automação DevSecOps

Plataforma self-service de deploy e automação de infraestrutura projetada para simplificar e padronizar o ciclo de entrega de aplicações (estilo Render/Vercel/Railway) em infraestrutura Linux de baixo custo.

A solução elimina intervenções manuais e o acesso SSH direto de desenvolvedores aos servidores, orquestrando todo o fluxo desde o disparo da esteira CI/CD até a publicação em contêineres Docker isolados com rollback instantâneo e gestão criptografada de segredos.

---

### 🏗️ Arquitetura & Fluxo de Execução

1. **Painel Web (Next.js / React):** Cadastro de aplicações conectadas ao GitHub, gerenciamento de variáveis de ambiente, acompanhamento de status em tempo real, logs e rollback.
2. **Orquestrador Backend (Java/Spring Boot ou Node.js/TypeScript):** Controla a alocação dinâmica de portas, cifra segredos em repouso (`AES-256-GCM`), dispara pipelines via API REST do GitHub (`workflow_dispatch`) e executa operações remotas via SSH/SFTP.
3. **Esteira CI/CD & DevSecOps (GitHub Actions + GHCR):** Executa análise de segredos, testes automatizados, scan de vulnerabilidades de contêineres e publica imagens imutáveis no *GitHub Container Registry* (`ghcr.io`).
4. **Ambiente de Execução (VPS Linux / Docker):** Recebe o arquivo `.env` restrito (`chmod 600`) via SFTP, realiza o `docker pull` da tag versionada e substitui o contêiner em execução com validação automática de `/health`.

---

### 🛠️ Stack Tecnológica

| Camada | Tecnologias |
| :--- | :--- |
| **Backend (Core & SSH Engine)** | Java (Spring Boot) ou Node.js (NestJS/Express) — REST API, JWT & cliente SSH/SFTP |
| **Frontend (Dashboard)** | Next.js, React, TypeScript, Tailwind CSS |
| **Banco de Dados** | PostgreSQL |
| **CI/CD & Container Registry** | GitHub Actions (`workflow_dispatch`), GitHub Container Registry (GHCR) |
| **Infraestrutura & Runtime** | Linux, Docker, Docker Compose, OpenSSH |
| **Segurança (DevSecOps)** | Criptografia `AES-256-GCM`, isolamento via `--env-file` (`chmod 600`), sanitização de comandos SSH, Gitleaks & Trivy |

---

### ✨ Funcionalidades Principais

- **Deploy Automatizado Ponta a Ponta:** Disparo de builds remotos no GitHub Actions com publicação versionada no GHCR e deploy automático via SSH.
- **Gestão Segura de Variáveis de Ambiente:** Criptografia autenticada `AES-256-GCM` no banco de dados e injeção exclusiva via `--env-file` (sem exposição de segredos em argumentos de linha de comando).
- **Rollback em 1 Clique:** Restauração imediata de versões anteriores reutilizando tags imutáveis já armazenadas no GHCR, sem necessidade de rebuild.
- **Visualização de Logs sem SSH:** Consulta segura da saída dos contêineres (`stdout`/`stderr`) diretamente pela interface web.
- **Alocação Dinâmica de Portas:** Mapeamento automático e isolado de portas externas por aplicação hospedada.

# Comandos rápidos para gerar a chave SSH e testar (usar o terminal bash ou o wsl)

### 1. Gera o par de chaves Ed25519 sem senha (passphrase vazia para automação da API)
ssh-keygen -t ed25519 -f infra/keys/id_ed25519 -N "" -C "terabits-platform-api"

### 2. Restringe a permissão da chave privada localmente
chmod 600 infra/keys/id_ed25519