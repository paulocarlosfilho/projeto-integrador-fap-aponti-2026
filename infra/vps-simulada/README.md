# Container Linux com OpenSSH (2222), Docker CLI e usuário restrito

### Nota: entrypoint.sh é o botão de "ligar" desse servidor. Quando você der docker compose up, ele cria a pasta /opt/terabits/apps,
### dá permissão para o usuário deploy-terabits mexer no Docker e liga o SSH.