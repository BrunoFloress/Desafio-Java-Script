# orders-api

API REST simples para o desafio técnico — gerencia pedidos (orders).

## Descrição
Projeto criado para demonstrar um CRUD básico com Node.js, Express e MongoDB (Mongoose). Possui mapeamento do payload de entrada para o modelo interno, tratamento de erros e rotas básicas.

## Estrutura
- `index.js` - ponto de entrada e rotas.
- `models/Order.js` - modelo Mongoose.
- `package.json` - dependências e scripts.
- `.env.example` - exemplo de variáveis de ambiente.

## Requisitos
- Node.js (>= 14)
- MongoDB (local ou Atlas)

## Instalação
1. `npm install`
2. Criar arquivo `.env` a partir de `.env.example` e ajustar `MONGO_URI` se necessário.
3. `npm start`

## Rotas principais
- `POST /order` — criar pedido (mapeia campos do payload).
- `GET /order/:orderId` — busca por `orderId`.
- `GET /order/list` — lista todos os pedidos.
- `PUT /order/:orderId` — atualiza pedido.
- `DELETE /order/:orderId` — deleta pedido.

## Observações
- O mapeamento aceita campos com nomes variantes (ex.: `numeroPedido`, `orderId`, `valorTotal`, `value`, `items`, `idItem`, etc).
- No campo `orderId`, se houver sufixo com hífen (`-`), ele é removido automaticamente.
- Essa implementação é mínima para atender o desafio. Em produção recomenda-se adicionar validação mais robusta, autenticação, testes automatizados e documentação (Swagger).
