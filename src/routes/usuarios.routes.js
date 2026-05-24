const express = require('express');

const {
	listarUsuarios,
	buscarUsuarioPorId,
	cadastrarUsuario,
	atualizarUsuario,
	removerUsuario
} = require('../controllers/usuariosController');

const router = express.Router();

router.get('/usuarios', listarUsuarios);
router.get('/usuarios/:id', buscarUsuarioPorId);
router.post('/usuarios', cadastrarUsuario);
router.put('/usuarios/:id', atualizarUsuario);
router.delete('/usuarios/:id', removerUsuario);

module.exports = router;