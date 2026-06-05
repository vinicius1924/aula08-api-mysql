const express = require('express');

const {
	login
} = require('../controllers/authController');

const {
	autenticarToken
} = require('../middlewares/authMiddleware');


const router = express.Router();

router.post('/login', login);
router.get('/perfil', autenticarToken, (req, res) => {
	res.json({
		mensagem: 'Rota protegida acessada com sucesso',
		usuario: req.usuario
	});
});

module.exports = router;