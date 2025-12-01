const db = require('../db');


async function createOrder(order) {
const client = await db.pool.connect();
try {
await client.query('BEGIN');
const insertOrderText = 'INSERT INTO "Order"(orderId, value, creationDate) VALUES($1, $2, $3)';
await client.query(insertOrderText, [order.orderId, order.value, order.creationDate]);


const insertItemText = 'INSERT INTO Items(orderId, productId, quantity, price) VALUES ($1, $2, $3, $4)';


for (const it of order.items) {
await client.query(insertItemText, [order.orderId, it.productId, it.quantity, it.price]);
}


await client.query('COMMIT');
return order;
} catch (err) {
await client.query('ROLLBACK');
throw err;
} finally {
client.release();
}
}


async function getOrderById(orderId) {
const orderRes = await db.query('SELECT * FROM "Order" WHERE orderId = $1', [orderId]);
if (orderRes.rowCount === 0) return null;
const itemsRes = await db.query('SELECT productId, quantity, price FROM Items WHERE orderId = $1', [orderId]);
const order = orderRes.rows[0];
return {
orderId: order.orderid,
value: Number(order.value),
creationDate: order.creationdate,
items: itemsRes.rows.map(r => ({ productId: r.productid, quantity: r.quantity, price: Number(r.price) }))
};
}


async function listOrders() {
const res = await db.query('SELECT * FROM "Order" ORDER BY creationDate DESC');
return res.rows;
}


async function deleteOrder(orderId) {
await db.query('DELETE FROM "Order" WHERE orderId = $1', [orderId]);
}


async function updateOrder(orderId, updateFields) {
// Atualização simples: aqui apenas atualizamos value e creationDate; items não serão atualizados neste exemplo
const text = 'UPDATE "Order" SET value=$1, creationDate=$2 WHERE orderId=$3';
await db.query(text, [updateFields.value, updateFields.creationDate, orderId]);
}


module.exports = { createOrder, getOrderById, listOrders, deleteOrder, updateOrder };