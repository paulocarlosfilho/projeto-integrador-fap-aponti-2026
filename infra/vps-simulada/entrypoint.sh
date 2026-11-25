#!/usr/bin/env bash
set -euo pipefail

# Ajusta permissão do socket Docker montado do host para o usuário deploy-terabits
if [ -S /var/run/docker.sock ]; then
  DOCKER_GID=$(stat -c '%g' /var/run/docker.sock)
  if ! getent group "$DOCKER_GID" >/dev/null 2>&1; then
    groupadd -g "$DOCKER_GID" docker-host
  fi
  DOCKER_GROUP=$(getent group "$DOCKER_GID" | cut -d: -f1)
  usermod -aG "$DOCKER_GROUP" deploy-terabits
fi

# Carrega chave pública SSH se montada no container
if [ -f /tmp/id_ed25519.pub ]; then
  cp /tmp/id_ed25519.pub /home/deploy-terabits/.ssh/authorized_keys
  chmod 600 /home/deploy-terabits/.ssh/authorized_keys
  chown deploy-terabits:deploy-terabits /home/deploy-terabits/.ssh/authorized_keys
fi

# Garante permissões restritas nos diretórios das aplicações
mkdir -p /opt/terabits/apps
chown -R deploy-terabits:deploy-terabits /opt/terabits
chmod 750 /opt/terabits/apps

echo "[Terabits VPS] OpenSSH iniciado na porta 22 (host 2222)..."
exec /usr/sbin/sshd -D -e