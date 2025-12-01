// index.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const Order = require('./models/Order');

const app = express();
app.use(bodyParser.json());

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ordersdb';
mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB conectado'))
  .catch(err => { console.error('Erro ao conectar MongoDB', err); process.exit(1); });

// Mapping function: converte o payload de entrada para o modelo interno.
function mapInputToOrder(body) {
  let orderId = String(body.numeroPedido || body.orderId || '');
  if (orderId.includes('-')) orderId = orderId.split('-')[0];

  const creationDate = body.dataCriacao ? new Date(body.dataCriacao).toISOString() : new Date().toISOString();

  const items = Array.isArray(body.items) ? body.items.map(i => ({
    productId: Number(i.idItem || i.productId || 0),
    quantity: Number(i.quantidadeItem || i.quantity || 0),
    price: Number(i.valorItem || i.price || 0)
  })) : [];

  return {
    orderId,
    value: Number(body.valorTotal || body.value || 0),
    creationDate,
    items
  };
}

// Routes
app.post('/order', async (req, res) => {
  try {
    const mapped = mapInputToOrder(req.body);
    if (!mapped.orderId) return res.status(400).json({ error: 'orderId inválido' });

    const exists = await Order.findOne({ orderId: mapped.orderId });
    if (exists) return res.status(409).json({ error: 'Pedido já existe com esse orderId' });

    const order = new Order(mapped);
    await order.save();
    return res.status(201).json(order);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Erro interno' });
  }
});

app.get('/order/:orderId', async (req, res) => {
  try {
    const { orderId } = req.params;
    const order = await Order.findOne({ orderId });
    if (!order) return res.status(404).json({ error: 'Pedido não encontrado' });
    return res.json(order);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Erro interno' });
  }
});

app.get('/order/list', async (req, res) => {
  try {
    const list = await Order.find().sort({ creationDate: -1 });
    return res.json(list);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Erro interno' });
  }
});

app.put('/order/:orderId', async (req, res) => {
  try {
    const { orderId } = req.params;
    const mapped = mapInputToOrder(req.body);
    mapped.orderId = orderId;
    const updated = await Order.findOneAndUpdate({ orderId }, mapped, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ error: 'Pedido não encontrado' });
    return res.json(updated);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Erro interno' });
  }
});

app.delete('/order/:orderId', async (req, res) => {
  try {
    const { orderId } = req.params;
    const deleted = await Order.findOneAndDelete({ orderId });
    if (!deleted) return res.status(404).json({ error: 'Pedido não encontrado' });
    return res.json({ message: 'Pedido deletado com sucesso' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Erro interno' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API rodando na porta ${PORT}`));
