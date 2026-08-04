# E-commerce — Byte & Box

Front-end de loja online (catálogo, carrinho, checkout e histórico) feito com **React + Vite**.  
Estado e dados ficam no **localStorage** do navegador — não há backend nesta versão.

**Autor:** [Yuri Medeiros](https://github.com/ymedeiros228)

## Stack

- React 18
- Vite
- React Router DOM
- CSS próprio (`src/styles.css`)

## Funcionalidades

- Listagem e cadastro/edição de produtos
- Carrinho de compras
- Checkout com endereço
- Histórico de pedidos
- Persistência local (localStorage)

## Como rodar

```bash
npm install
npm run dev
```

App em: `http://localhost:5173`

## Scripts

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Desenvolvimento |
| `npm run build` | Build de produção |
| `npm run preview` | Preview do build |

## Estrutura

```
src/
  components/   # ProductList, Cart, Checkout, OrderHistory…
  assets/
  App.jsx
  main.jsx
  styles.css
```

## Observação de portfólio

Projeto de front para praticar fluxos de e-commerce no cliente.  
Para APIs, auth e pagamentos, veja o flagship **[SIGAPS](https://github.com/ymedeiros228/sigaps)** (NestJS + PostgreSQL).
