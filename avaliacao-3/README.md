
# Devpool Avaliação 3

## Requisitos ##
### Linux ###

-  Siga diretamente para a configuração do [Docker](#configuração) 😎.

### Windows ###

- Windows 10 versão 2004 build 19043 ou superior;
- WSL 2 Habilitado;

#### Habilitar WSL ####

- Execute o Windows PowerShell como administrador;
- Digite `wsl –install` na linha de comando e tecle enter;
- Espere a operação finalizar e reiniciei o seu computador;
![Captura de tela de 2022-10-25 19-27-17](https://user-images.githubusercontent.com/65187129/197893922-5b7786c6-c6b7-4dac-b2f4-84d68e5940e2.png)

- Após reiniciar abra o terminal do WSL e espere ser configurado automaticamente o ambiente linux para windows:
![Captura de tela de 2022-10-25 19-26-49](https://user-images.githubusercontent.com/65187129/197893864-d087051c-515e-4a5f-9f06-1b92a614bd06.png)

-  Após finalizar é necessário criar um nome de usuário e uma senha para o novo subsistema.

##### Úteis #####

- Para mais detalhes acesse a [documentação oficial](https://learn.microsoft.com/en-us/windows/wsl/install);
- [Para entender melhor](https://www.youtube.com/watch?v=o1_E4PBl30s)

# Configuração #
1) Realize a instalação do [Docker Desktop](https://docs.docker.com/compose/install/) e reinicie a máquina caso necessário.

2) Atualize o seu repositório em sua máquina (via `git pull` ou GitHub desktop), e abra o projeto no VSCode.

4) Copie o arquivo `.env.example` dentro da mesma pasta e renomeie-o para `.env`:

![GIF copia env](https://github.com/Matheus-Lara/estrutura-avaliacao-devpool/assets/63257275/d50ae807-0144-49c1-bd3a-a83a3491dafd)

4) Abra o terminal / prompt do vscode na pasta `avaliacao-3` que foi adicionada no seu repositório:

![terminal](https://github.com/Matheus-Lara/estrutura-avaliacao-devpool/assets/63257275/f203e06c-70b0-4ffc-9916-20be0d494188)

6) Com o terminal aberto, execute o comando `docker compose build` e aguarde a build das imagens, ao final do processo você deverá encontrar uma tela semelhante ao exemplo abaixo com as mensagens em azul:

![Screenshot from 2022-10-20 17-29-25](https://user-images.githubusercontent.com/63257275/197196849-c3139766-3898-4534-a11a-47f19ea77976.png)

6) Execute o comando `docker compose up` no seu terminal / prompt de comando, os logs dos serviços de banco de dados e servidor apache devem aparecer conforme abaixo:

![Screenshot from 2022-10-20 17-36-26](https://user-images.githubusercontent.com/63257275/197197046-5b9db8b9-edde-41e2-9903-4aad61f2d6ae.png)

7) Caso desejado, pode instalar a extensão docker (Microsoft) no VSCode:

![Screenshot from 2022-10-20 17-37-55](https://user-images.githubusercontent.com/63257275/197199047-dedaeb7e-40e2-4207-a03f-07ca78c232a3.png)

8) com a extensão do docker, é possível ver se os serviços estão funcionando, pelo menu lateral esquerdo do VSCode. O exemplo abaixo mostra os dois serviços funcionando (play verde):

![Screenshot from 2022-10-20 17-39-56](https://user-images.githubusercontent.com/63257275/197199203-d8d98b49-2527-409a-9b62-1feefa90212c.png)

9) abra o seu navegador e acesse o endereço http://localhost:88, a tela abaixo deve carregar se os serviços estiverem funcionando:

![image](https://github.com/Matheus-Lara/estrutura-avaliacao-devpool/assets/63257275/412b829b-643e-44c9-9bcd-86560b738095)


## Banco de dados
É necessário nos fornecer os scripts que foram utilizados para a criação das tabelas no banco de dados para o projeto, para isso coloque-os no arquivo `01-database.sql`presente na pasta `.docker/config/mysql/initdb.sql`. Isso é valido para qualquer outro script utilizado no banco de dados, por exemplo se você adicionou novas colunas após a criação da tabela.
