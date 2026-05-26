const conexao = require('../database/conexao');
const bcrypt = require('bcrypt');

async function listarUsuarios(req, res) {
	try {
		const [usuarios] = await conexao.query(
			'SELECT id, nome, email FROM usuarios'
		);

		res.json(usuarios);
	} catch (erro) {
		console.error(erro);

		res.status(500).json({
			mensagem: 'Erro ao buscar usuários'
		});
	}
}

async function buscarUsuarioPorId(req, res) {
	try {
		const id = req.params.id;

		const [usuarios] = await conexao.query(
			'SELECT id, nome, email FROM usuarios WHERE id = ?',
			[id]
		);

		if (usuarios.length === 0) {
			return res.status(404).json({
				mensagem: 'Usuário não encontrado'
			});
		}

		res.json(usuarios[0]);
	} catch (erro) {
		console.error(erro);

		res.status(500).json({
			mensagem: 'Erro ao buscar usuário'
		});
	}
}

async function cadastrarUsuario(req, res) {
	try {
		const nome = req.body.nome;
		const email = req.body.email;
		const senha = req.body.senha;

		if (!nome || !email || !senha) {
			return res.status(400).json({
				mensagem: 'Nome, email e senha são obrigatórios'
			});
		}

		const [usuariosExistentes] = await conexao.query(
			'SELECT id FROM usuarios WHERE email = ?',
			[email]
		);

		if (usuariosExistentes.length > 0) {
			return res.status(400).json({
				mensagem: 'Já existe um usuário cadastrado com este email'
			});
		}

		const senhaCriptografada = await bcrypt.hash(senha, 10);

		const [resultado] = await conexao.query(
			'INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)',
			[nome, email, senhaCriptografada]
		);

		res.status(201).json({
			mensagem: 'Usuário cadastrado com sucesso',
			id: resultado.insertId,
			nome: nome,
			email: email
		});
	} catch (erro) {
		console.error(erro);

		res.status(500).json({
			mensagem: 'Erro ao cadastrar usuário'
		});
	}
}

async function atualizarUsuario(req, res) {
	try {
		const id = req.params.id;
		const nome = req.body.nome;
		const email = req.body.email;

		if (!nome || !email) {
			return res.status(400).json({
				mensagem: 'Nome e email são obrigatórios'
			});
		}

		const [resultado] = await conexao.query(
			'UPDATE usuarios SET nome = ?, email = ? WHERE id = ?',
			[nome, email, id]
		);

		if (resultado.affectedRows === 0) {
			return res.status(404).json({
				mensagem: 'Usuário não encontrado'
			});
		}

		res.json({
			mensagem: 'Usuário atualizado com sucesso',
			id: Number(id),
			nome: nome,
			email: email
		});
	} catch (erro) {
		console.error(erro);

		res.status(500).json({
			mensagem: 'Erro ao atualizar usuário'
		});
	}
}

async function removerUsuario(req, res) {
	try {
		const id = req.params.id;

		const [resultado] = await conexao.query(
			'DELETE FROM usuarios WHERE id = ?',
			[id]
		);

		if (resultado.affectedRows === 0) {
			return res.status(404).json({
				mensagem: 'Usuário não encontrado'
			});
		}

		res.json({
			mensagem: 'Usuário removido com sucesso'
		});
	} catch (erro) {
		console.error(erro);

		res.status(500).json({
			mensagem: 'Erro ao remover usuário'
		});
	}
}

module.exports = {
	listarUsuarios,
	buscarUsuarioPorId,
	cadastrarUsuario,
	atualizarUsuario,
	removerUsuario
};