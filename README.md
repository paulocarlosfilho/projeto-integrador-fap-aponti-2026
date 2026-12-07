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


## 🧪 Ambiente de Desenvolvimento — VPS Simulada

O projeto disponibiliza uma VPS simulada em Docker, baseada no Ubuntu 22.04, para permitir testes de infraestrutura e deploy sem a necessidade de contratar uma máquina virtual externa.

A VPS possui:

OpenSSH Server para acesso remoto.
Docker CLI para gerenciamento de contêineres.
Docker Socket compartilhado com o computador hospedeiro.
Usuário dedicado deploy-terabits.
Autenticação SSH por chave pública.
Volume persistente para armazenar arquivos das aplicações.
Healthcheck para verificar a disponibilidade do serviço SSH.

### 1. Pré-requisitos
Antes de iniciar, instale:

Docker Desktop.
Git.
OpenSSH Client.
O Docker Desktop deve estar em execução e configurado para utilizar contêineres Linux.

Verifique as instalações:
```bash
docker --version
docker compose version
ssh -V
git --version
```

### 2. Configuração da chave SSH
A VPS utiliza autenticação SSH por chave pública, sem necessidade de senha.

Na raiz do projeto, execute o comando abaixo caso as chaves ainda não existam:

```bash
if (!(Test-Path infra/keys/id_ed25519)) {
    ssh-keygen -t ed25519 -f infra/keys/id_ed25519 -N "" -C "terabits-platform-api"
}
```
O comando gera dois arquivos:

- infra/keys/id_ed25519: chave privada utilizada para acessar a VPS.
- infra/keys/id_ed25519.pub: chave pública disponibilizada à VPS.

Verifique se os arquivos existem:

```bash
Test-Path infra/keys/id_ed25519
Test-Path infra/keys/id_ed25519.pub
```

Os dois comandos devem retornar True.

Importante: nunca compartilhe ou versione a chave privada. Os arquivos de chave devem permanecer ignorados pelo Git.

### 3. Inicialização da VPS
Na raiz do projeto, execute:

```bash
docker compose up -d --build
```

### 1. Gerar o par de chaves

Execute na raiz do projeto, caso as chaves ainda não existam:

```bash
ssh-keygen -t ed25519 -f infra/keys/id_ed25519 -N "" -C "terabits-platform-api"
```

O comando gera dois arquivos:

- `id_ed25519`: chave privada, utilizada para acessar a VPS.
- `id_ed25519.pub`: chave pública, disponibilizada à VPS para autenticação.

### 2. Permissões da chave privada

No Linux, WSL ou Git Bash, execute:

```bash
chmod 600 infra/keys/id_ed25519
```

No Windows PowerShell, essa etapa não utiliza o comando `chmod`. A chave deve permanecer acessível somente ao usuário autorizado.

### 3. Acessar a VPS simulada

Com a VPS em execução, utilize:

```bash
ssh -i infra/keys/id_ed25519 -p 2222 deploy-terabits@localhost
```

Na primeira conexão, confirme a autenticidade do host digitando `yes`.

**Importante:** nunca envie ou versione a chave privada `id_ed25519`. Os arquivos de chave devem permanecer ignorados pelo Git.
