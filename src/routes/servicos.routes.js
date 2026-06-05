const express = require('express');

const {
    listarServicos,
    buscarServicoPorId,
    cadastrarServico,
    atualizarServico,
    inativarServico
} = require('../controllers/servicosController');

const {
	autenticarToken
} = require('../middlewares/authMiddleware');

const router = express.Router();

router.get('/servicos', listarServicos);
router.get('/servicos/:id', buscarServicoPorId);
router.post('/servicos', autenticarToken, cadastrarServico);
router.put('/servicos/:id', autenticarToken, atualizarServico);
router.delete('/servicos/:id', autenticarToken, inativarServico);

module.exports = router;