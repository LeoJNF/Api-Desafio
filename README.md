# **Orders API**

## API simples para gerenciamento de pedidos, criada como parte de um desafio técnico. Permite criar, listar, buscar, atualizar e deletar pedidos.

### Tecnologias:
* Node.js
* Express
* PostgreSQL
* Docker
* pg

### Como rodar o projeto
1. Instale as dependências
npm install

2. Configure o arquivo .env

### Exemplo:

PORT=3000
DATABASE_URL=postgres://postgres:postgres@localhost:5432/ordersdb

3. Suba o banco PostgreSQL (opcional com Docker)
docker compose up -d

4. Inicie a API
npm start

## Endpoints principais
### Criar pedido
POST /order

Buscar pedido
GET /order/:id

Listar pedidos
GET /order/list

Atualizar pedido
PUT /order/:id

Deletar pedido
DELETE /order/:id

## Estrutura das tabelas
### Order
* orderId
* value
* creationDate
### Items
* id
* orderId
* productId
* quantity
* price

