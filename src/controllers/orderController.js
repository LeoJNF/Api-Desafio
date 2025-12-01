const orderModel = require('../models/orderModel');
const { v4: uuidv4 } = require('uuid');


function normalizeBody(body) {
// mapping solicitado no teste
return {
orderId: body.numeroPedido || `order-${uuidv4()}`,
value: body.valorTotal,
creationDate: new Date(body.dataCriacao || new Date()).toISOString(),
items: (body.items || []).map(i => ({
productId: Number(i.idItem),
quantity: i.quantidadeItem,
price: i.valorItem
}))
};
}


async function create(req, res) {
try {
const order = normalizeBody(req.body);
const created = await orderModel.createOrder(order);
res.status(201).json(created);
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Erro ao criar pedido', error: err.message });
}
}


async function getById(req, res) {
try {
const id = req.params.id;
const order = await orderModel.getOrderById(id);
if (!order) return res.status(404).json({ message: 'Pedido não encontrado' });
res.json(order);
} catch (err) {
console.error(err);
module.exports = { create, getById, list, remove, update };}}