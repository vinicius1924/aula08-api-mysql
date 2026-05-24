const express = require('express');

const {
    listarServicos,
    buscarServicoPorId,
    cadastrarServico,
    atualizarServico,
    inativarServico
} = require('../controllers/servicosController');

const router = express.Router();

router.get('/servicos', listarServicos);
router.get('/servicos/:id', buscarServicoPorId);
router.post('/servicos', cadastrarServico);
router.put('/servicos/:id', atualizarServico);
router.delete('/servicos/:id', inativarServico);

module.exports = router;