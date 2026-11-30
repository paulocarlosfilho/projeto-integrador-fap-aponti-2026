
# VPS Simulada - Terabits

## Objetivo

Este diretório contém a configuração da VPS simulada utilizada no ambiente de desenvolvimento do projeto Terabits.

A VPS é executada em um container Docker baseado no Ubuntu 22.04, permitindo simular um servidor Linux sem a necessidade de contratar uma máquina virtual externa.

## Componentes

- **Dockerfile:** constrói a imagem da VPS, instalando o OpenSSH Server e o Docker CLI.
- **entrypoint.sh:** configura o acesso por chave SSH, ajusta as permissões necessárias e inicia o serviço SSH.
- **Docker Socket:** permite que a VPS utilize o Docker Engine do computador hospedeiro.

## Execução

Os comandos devem ser executados no terminal, a partir da raiz do repositório.

Construir a imagem e iniciar a VPS:

```bash
docker compose up -d --build vps-simulada
```

Verificar o estado do container:

```bash
docker compose ps
```

Consultar os logs:

```bash
docker compose logs -f vps-simulada
```

## Acesso SSH

Com o container em execução, acessar a VPS utilizando:

```bash
ssh -i infra/keys/id_ed25519 -p 2222 deploy-terabits@localhost
```

Após conectar, alguns comandos úteis para verificar o ambiente são:

```bash
whoami
cat /etc/os-release
docker version
docker ps
```

O usuário de acesso é `deploy-terabits`.

## Encerramento

Para parar e remover o container:

```bash
docker compose down
```

Os dados armazenados no volume nomeado `vps-apps` são preservados ao executar esse comando.

## Observação de segurança

O acesso ao Docker Socket concede privilégios elevados sobre o Docker Engine do computador hospedeiro. Esse recurso é utilizado exclusivamente para a simulação local do projeto acadêmico e não deve ser considerado uma configuração de produção.
