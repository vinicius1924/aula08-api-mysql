const express = require('express');

const {
	listarAgendamentos,
	buscarAgendamentoPorId,
	cadastrarAgendamento,
	removerAgendamento,
	listarAgendamentosPorUsuario,
	listarAgendamentosPorServico
} = require('../controllers/agendamentosController');

const router = express.Router();

router.get('/agendamentos', listarAgendamentos);
router.get('/agendamentos/:id', buscarAgendamentoPorId);
router.post('/agendamentos', cadastrarAgendamento);
router.delete('/agendamentos/:id', removerAgendamento);

router.get('/usuarios/:id/agendamentos', listarAgendamentosPorUsuario);
router.get('/servicos/:id/agendamentos', listarAgendamentosPorServico);

module.exports = router;