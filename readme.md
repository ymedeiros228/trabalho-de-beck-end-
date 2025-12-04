# Plugado — E‑commerce Backend

> **Descrição curta**
>
> Backend RESTful para o e‑commerce **Plugado** — gerencia produtos, categorias, usuários, carrinhos, pedidos e integrações de pagamento. Este README explica instalação, variáveis de ambiente, rotas principais, scripts e como subir para o Git/produção.

---

## Índice

1. Descrição
2. Recursos (features)
3. Tecnologias
4. Pré‑requisitos
5. Instalação local
6. Variáveis de ambiente (exemplo)
7. Banco de dados e migração/seeding
8. Scripts úteis (npm)
9. API — endpoints principais (resumo)
10. Autenticação e autorização
11. Testes
12. Deploy
13. Contribuição
14. Dúvidas / Contato
15. Licença

---

## 1. Descrição

Este repositório contém o código do backend do Plugado — responsável por fornecer a API consumida pelo front‑end do e‑commerce. A API expõe endpoints para gerenciamento de catálogo (produtos/categorias), autenticação de usuários, carrinho, pedidos e integração com provedores de pagamento.

> ⚠️ **Observação:** este README foi escrito para cobrir um fluxo genérico. Se algum detalhe (ORM, nome do banco, provedores) estiver diferente no seu projeto, me diga qual é que eu atualizo o README.

## 2. Recursos

* Registro / login de usuário (com JWT)
* Perfis de usuário (cliente / admin)
* CRUD de produtos e categorias
* Carrinho de compras
* Criação e listagem de pedidos
* Integração com gateway de pagamento (ex.: Stripe) — placeholder
* Validação e tratamento de erros centralizado
* Documentação de API (ex.: Swagger / Postman collection)

## 3. Tecnologias

Este projeto usa (exemplo):

* Node.js (v16+ ou v18+)
* Express.js
* MongoDB (com Mongoose) — ou outro banco configurado no `.env`
* JSON Web Tokens (JWT) para autenticação
* bcrypt para hash de senhas
* dotenv para variáveis de ambiente
* Jest / Supertest para testes (opcional)
* Docker (opcional)

> Ajuste a lista conforme o stack real do seu projeto.

## 4. Pré‑requisitos

* Node.js instalado
* npm ou yarn
* MongoDB rodando localmente ou acesso a uma instância remota
* (Opcional) Docker e Docker Compose se houver `docker-compose.yml`

## 5. Instalação local

Clone o repositório e instale dependências:

```bash
git clone git@github.com:seu-usuario/plugado-backend.git
cd plugado-backend
npm install
# ou
# yarn install
```

Copie o arquivo de exemplo de variáveis de ambiente e edite:

```bash
cp .env.example .env
# abra .env e preencha com seus valores
```

Inicie o servidor em modo de desenvolvimento:

```bash
npm run dev
# ou
# yarn dev
```

O servidor deverá subir em `http://localhost:3000` (ou porta configurada em `.env`).

## 6. Variáveis de ambiente (exemplo)

Coloque no `.env` (exemplo):

```
NODE_ENV=development
PORT=3000
MONGO_URI=mongodb://localhost:27017/plugado
JWT_SECRET=supersegredotoken
JWT_EXPIRES_IN=7d
BCRYPT_SALT_ROUNDS=10
STRIPE_SECRET_KEY=sk_test_xxx
FRONTEND_URL=http://localhost:5173
```

> **Importante:** nunca comite o `.env` com valores reais. Use `.env.example` no repositório.

## 7. Banco de dados e seeding

* Se usar MongoDB com Mongoose, crie scripts de seed para popular usuários e produtos de teste.
* Exemplo de comando para seed:

```bash
npm run seed:import
npm run seed:destroy
```

Inclua instruções específicas caso utilize migrações (TypeORM, Migrate, etc.).

## 8. Scripts úteis (npm)

Sugestão de scripts no `package.json`:

```json
{
  "scripts": {
    "start": "node ./dist/server.js",
    "dev": "nodemon --watch src --exec ts-node src/server.ts",
    "build": "tsc",
    "lint": "eslint . --fix",
    "test": "jest --runInBand",
    "seed:import": "node ./seeder/import.js",
    "seed:destroy": "node ./seeder/destroy.js"
  }
}
```

Adapte conforme seu setup (JavaScript puro vs TypeScript).

## 9. API — Endpoints principais (resumo)

Abaixo está um resumo das rotas mais relevantes. Substitua as rotas conforme a implementação real.

### Autenticação

* `POST /api/auth/register` — registra usuário
* `POST /api/auth/login` — realiza login e retorna JWT
* `POST /api/auth/refresh` — (opcional) renova token

### Usuários

* `GET /api/users` — listar usuários (admin)
* `GET /api/users/:id` — obter perfil
* `PUT /api/users/:id` — atualizar usuário

### Produtos

* `GET /api/products` — listar produtos (com filtros, paginação)
* `GET /api/products/:id` — detalhes do produto
* `POST /api/products` — criar produto (admin)
* `PUT /api/products/:id` — atualizar produto (admin)
* `DELETE /api/products/:id` — remover (admin)

### Categorias

* `GET /api/categories`
* `POST /api/categories` (admin)

### Carrinho

* `GET /api/cart` — obter carrinho do usuário
* `POST /api/cart` — adicionar item
* `PUT /api/cart` — atualizar quantidade
* `DELETE /api/cart/:itemId` — remover item

### Pedidos

* `POST /api/orders` — criar pedido / checkout
* `GET /api/orders` — listar pedidos do usuário
* `GET /api/orders/:id` — detalhes do pedido
* `PUT /api/orders/:id` — atualizar status (admin)

### Pagamentos (exemplo)

* `POST /api/payments/create-payment-intent` — criar pagamento (Stripe)
* `POST /api/webhooks/stripe` — webhook para confirmar pagamentos

> Inclua exemplos de request/response quando possível (Postman/Insomnia collection é ideal).

## 10. Autenticação e autorização

* A API usa JWT. Proteja rotas autenticadas com middleware (`authMiddleware`) que verifica o token e popula `req.user`.
* Use middleware `isAdmin` para rotas administrativas.

Exemplo de como enviar token no header:

```
Authorization: Bearer <JWT_TOKEN>
```

## 11. Testes

* Testes unitários e de integração com Jest + Supertest.
* Para rodar os testes:

```bash
npm test
```

* Recomenda‑se usar um banco de testes (ex.: `MONGO_URI_TEST`) para evitar poluir a base de desenvolvimento.

## 12. Deploy

Passos gerais para deploy (Heroku, Render, Railway, Fly.io, etc.):

1. Configure variáveis de ambiente na plataforma de hospedagem.
2. Configure `Procfile` (se Heroku) ou Dockerfile se usar contêiner.
3. Ajuste a `PORT` para usar `process.env.PORT || 3000`.
4. Configure as URIs do banco com string segura (ex.: Mongo Atlas).
5. Se usar webhooks (Stripe), exponha endpoints com URL pública (use ngrok em dev).

Com Git:

```bash
git add .
git commit -m "Mensagem de commit"
git push origin main
```

## 13. Contribuição

Se outras pessoas forem contribuir, adicione:

* Guidelines de branch (`main` protegido, `develop` etc.)
* Convenção de commits (ex.: Conventional Commits)
* Código de conduta e CONTRIBUTING.md

## 14. Dúvidas / Contato

Se precisar que eu ajuste esse README com detalhes reais do projeto (por exemplo: rotas exatas, modelos Mongoose, nomes de scripts, provider de pagamento utilizado, exemplos de request/response), me mande esses detalhes e eu atualizo o arquivo.

## 15. Licença

Defina a licença do projeto (por exemplo MIT):

```
MIT License
```

---

### Anexos úteis (sugestões)

* `Postman` ou `Insomnia` export com collection das rotas
* `Swagger` (OpenAPI) para documentação automática
* `Dockerfile` e `docker-compose.yml` para facilitar deploy local
* `CI/CD` (GitHub Actions) para rodar testes e lint automaticamente

---

*README gerado por ChatGPT — se quiser eu personalizo agora com os nomes exatos das rotas, scripts e variáveis do seu projeto.*
