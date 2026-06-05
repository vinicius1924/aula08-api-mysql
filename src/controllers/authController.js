const bcrypt = require('bcrypt');
const conexao = require('../database/conexao');
const jwt = require('jsonwebtoken');

async function login(req, res) {
	try {
		const email = req.body.email;
		const senha = req.body.senha;

		if (!email || !senha) {
			return res.status(400).json({
				mensagem: 'Email e senha são obrigatórios'
			});
		}

		const [usuarios] = await conexao.query(
			'SELECT id, nome, email, senha FROM usuarios WHERE email = ?',
			[email]
		);

		if (usuarios.length === 0) {
			return res.status(401).json({
				mensagem: 'Email ou senha inválidos'
			});
		}

		const usuario = usuarios[0];

		const senhaCorreta = await bcrypt.compare(senha, usuario.senha);

		if (!senhaCorreta) {
			return res.status(401).json({
				mensagem: 'Email ou senha inválidos'
			});
		}

		const token = jwt.sign(
			{
				id: usuario.id,
				nome: usuario.nome,
				email: usuario.email
			},
			process.env.JWT_SECRET,
			{
				expiresIn: process.env.JWT_EXPIRES_IN
			}
		);

		res.json({
			mensagem: 'Login realizado com sucesso',
			token: token,
			usuario: {
				id: usuario.id,
				nome: usuario.nome,
				email: usuario.email
			}
		});
	} catch (erro) {
		console.error(erro);

		res.status(500).json({
			mensagem: 'Erro ao realizar login'
		});
	}
}

module.exports = {
	login
};