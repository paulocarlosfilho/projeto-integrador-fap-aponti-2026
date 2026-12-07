# Uma vps simulada para não gastarmos dinheiro na aws.
# Ele cria um Ubuntu com SSH ligado (para o sistema entrar nele) e com o Docker instalado (para ele rodar os sites/APIs dos clientes).

FROM ubuntu:22.04

ENV DEBIAN_FRONTEND=noninteractive

# Instala OpenSSH Server, curl, ca-certificates e Docker CLI oficial
RUN apt-get update && apt-get install -y --no-install-recommends \
    openssh-server \
    curl \
    ca-certificates \
    gnupg \
    sudo \
    iproute2 \
    && install -m 0755 -d /etc/apt/keyrings \
    && curl -fsSL https://download.docker.com/linux/ubuntu/gpg | gpg --dearmor -o /etc/apt/keyrings/docker.gpg \
    && chmod a+r /etc/apt/keyrings/docker.gpg \
    && echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu jammy stable" \
       > /etc/apt/sources.list.d/docker.list \
    && apt-get update \
    && apt-get install -y --no-install-recommends docker-ce-cli \
    && rm -rf /var/lib/apt/lists/*

# Cria usuário dedicado de deploy sem privilégios irrestritos de root
RUN useradd -m -s /bin/bash deploy-terabits \
    && mkdir -p /home/deploy-terabits/.ssh /opt/terabits/apps /var/run/sshd \
    && chmod 700 /home/deploy-terabits/.ssh \
    && chown -R deploy-terabits:deploy-terabits /home/deploy-terabits /opt/terabits

# Hardening do daemon SSH (desabilita root e autenticação por senha)
RUN sed -i 's/#PermitRootLogin prohibit-password/PermitRootLogin no/' /etc/ssh/sshd_config \
    && sed -i 's/#PasswordAuthentication yes/PasswordAuthentication no/' /etc/ssh/sshd_config \
    && sed -i 's/#PubkeyAuthentication yes/PubkeyAuthentication yes/' /etc/ssh/sshd_config

COPY entrypoint.sh /usr/local/bin/entrypoint.sh
RUN chmod +x /usr/local/bin/entrypoint.sh

EXPOSE 22

ENTRYPOINT ["/usr/local/bin/entrypoint.sh"]