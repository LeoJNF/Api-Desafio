const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/orderController');


// criar
router.post('/order', ctrl.create);
// obter por id (orderId é passado na URL)
router.get('/order/:id', ctrl.getById);
// listar todos
router.get('/order/list', ctrl.list);
// atualizar
router.put('/order/:id', ctrl.update);
// deletar
router.delete('/order/:id', ctrl.remove);


module.exports = router;