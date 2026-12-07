#!/usr/bin/env bash
set -euo pipefail

echo "[Terabits VPS] Inicializando ambiente..."

# Verifica a disponibilidade do Docker Socket
if [ ! -S /var/run/docker.sock ]; then
  echo "[Terabits VPS] ERRO: Docker Socket não encontrado."
  echo "[Terabits VPS] Verifique o compartilhamento do socket no docker-compose.yml."
  exit 1
fi

DOCKER_GID=$(stat -c '%g' /var/run/docker.sock)

echo "[Terabits VPS] Docker Socket encontrado. GID: ${DOCKER_GID}"


# Configura o grupo de acesso ao Docker Socket
if ! getent group "$DOCKER_GID" >/dev/null 2>&1; then
  groupadd -g "$DOCKER_GID" docker-host
fi

DOCKER_GROUP=$(getent group "$DOCKER_GID" | cut -d: -f1)

if [ -z "$DOCKER_GROUP" ]; then
  echo "[Terabits VPS] ERRO: Não foi possível identificar o grupo Docker."
  exit 1
fi

usermod -aG "$DOCKER_GROUP" deploy-terabits

# Confirma a associação do usuário ao grupo
if ! id -nG deploy-terabits | tr ' ' '\n' | grep -Fxq "$DOCKER_GROUP"; then
  echo "[Terabits VPS] ERRO: Usuário deploy-terabits não pertence ao grupo Docker."
  exit 1
fi

echo "[Terabits VPS] Usuário deploy-terabits associado ao grupo ${DOCKER_GROUP}."

# Configura chave pública SSH
SSH_PUBLIC_KEY="/tmp/id_ed25519.pub"
SSH_AUTHORIZED_KEYS="/home/deploy-terabits/.ssh/authorized_keys"

if [ ! -f "$SSH_PUBLIC_KEY" ]; then
  echo "[Terabits VPS] ERRO: Chave pública SSH não encontrada."
  exit 1
fi

if [ ! -s "$SSH_PUBLIC_KEY" ]; then
  echo "[Terabits VPS] ERRO: Arquivo da chave pública está vazio."
  exit 1
fi

# Instala a chave pública para autenticação SSH
install -o deploy-terabits \
  -g deploy-terabits \
  -m 600 \
  "$SSH_PUBLIC_KEY" \
  "$SSH_AUTHORIZED_KEYS"

# Confirma a instalação da chave
if [ ! -s "$SSH_AUTHORIZED_KEYS" ]; then
  echo "[Terabits VPS] ERRO: Não foi possível configurar a chave SSH."
  exit 1
fi

echo "[Terabits VPS] Chave pública SSH configurada com sucesso."


# Configura diretórios das aplicações
mkdir -p /opt/terabits/apps

chown -R deploy-terabits:deploy-terabits /opt/terabits

chmod 750 /opt/terabits/apps

# Verifica acesso ao Docker
if ! docker info >/dev/null 2>&1; then
  echo "[Terabits VPS] ERRO: Não foi possível acessar o Docker Engine."
  exit 1
fi

echo "[Terabits VPS] Docker disponível."
echo "[Terabits VPS] OpenSSH iniciado na porta 22."

exec /usr/sbin/sshd -D -e
