# Aula-18-Frontend-Autenticacao

Este projeto consiste no desenvolvimento de um frontend utilizando **Next.js e TypeScript**, com o objetivo de implementar funcionalidades de autenticação de usuários e integração com uma API backend.

O projeto foi desenvolvido a partir da estrutura disponibilizada na disciplina, acrescentando recursos de cadastro, login, logout e gerenciamento de sessões por meio de cookies contendo tokens JWT.

## Funcionalidades

O frontend possui as seguintes funcionalidades:

- Cadastro de novos usuários.
- Login de usuários com e-mail e senha.
- Logout de usuários.
- Validação dos formulários utilizando Zod.
- Exibição de mensagens de sucesso e erro utilizando Sonner.
- Envio e recebimento de cookies contendo tokens JWT.
- Integração com o backend para autenticação.
- Listagem de filmes.
- Cadastro, edição e exclusão de filmes.

## Tecnologias e bibliotecas utilizadas

As principais tecnologias e bibliotecas utilizadas no desenvolvimento são:

- **Next.js:** framework React utilizado para o desenvolvimento da aplicação.
- **React:** biblioteca para construção das interfaces.
- **TypeScript:** linguagem utilizada para adicionar tipagem estática ao projeto.
- **Zod:** biblioteca utilizada para validação dos formulários.
- **Sonner:** biblioteca utilizada para exibição de notificações.
- **CSS:** utilizado para estilização dos componentes e páginas.

## Integração com o Backend

O frontend realiza requisições HTTP para o backend responsável pela autenticação e gerenciamento dos dados.

O projeto utiliza o backend desenvolvido na Aula 17:

**Repositório:** aula-17-backend-autenticacao.

A comunicação acontece por meio de requisições à API, utilizando cookies para transportar o token JWT durante o processo de autenticação.

## Configuração do ambiente

Antes de executar o projeto, é necessário ter instalado:

- Node.js.
- npm.

### Variáveis de ambiente

Na raiz do projeto, crie um arquivo chamado `.env.local` e adicione a seguinte variável:

```env
NEXT_PUBLIC_API_URL="http://localhost:3001"
```

Essa variável define o endereço da API backend utilizada pelo frontend.

## Instalação e execução

Após clonar o repositório, acesse a pasta do projeto e execute os seguintes comandos:

**1. Instalar as dependências:**

```bash
npm install
```

**2. Iniciar o servidor de desenvolvimento:**

```bash
npm run dev
```

Após a inicialização, a aplicação estará disponível em:

http://localhost:3000

**Importante:** Para o funcionamento completo da aplicação, o backend também deverá estar em execução na porta 3001.

## Observações

O projeto foi desenvolvido como atividade prática da disciplina, com o objetivo de aplicar conceitos de desenvolvimento frontend, validação de dados, comunicação com APIs e autenticação de usuários utilizando tokens JWT.