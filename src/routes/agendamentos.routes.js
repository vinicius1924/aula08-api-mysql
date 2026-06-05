const express = require('express');

const {
	listarAgendamentos,
	buscarAgendamentoPorId,
	cadastrarAgendamento,
	removerAgendamento,
	listarAgendamentosPorUsuario,
	listarAgendamentosPorServico
} = require('../controllers/agendamentosController');

const {
	autenticarToken
} = require('../middlewares/authMiddleware');

const router = express.Router();

router.get('/agendamentos', autenticarToken, listarAgendamentos);
router.get('/agendamentos/:id', autenticarToken, buscarAgendamentoPorId);
router.post('/agendamentos', autenticarToken, cadastrarAgendamento);
router.delete('/agendamentos/:id', autenticarToken, removerAgendamento);

router.get('/usuarios/:id/agendamentos', autenticarToken, listarAgendamentosPorUsuario);
router.get('/servicos/:id/agendamentos', autenticarToken, listarAgendamentosPorServico);

module.exports = router;