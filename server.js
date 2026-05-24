const app = require('./src/app');

app.listen(3000, () => {
	console.log('Servidor rodando em http://localhost:3000');
});

// const express = require('express');
// const conexao = require('./src/database/conexao');

// const app = express();

// app.use(express.json());

// app.get('/', (req, res) => {
//     res.send('API com MySQL funcionando');
// });

// app.get('/api/usuarios', async (req, res) => {
// 	try {
// 		const usuarios = await conexao.query(
// 			'SELECT id, nome, email FROM usuarios'
// 		);

// 		res.json(usuarios[0]);
// 	} 
// 	catch (erro) {
// 		console.error(erro);

// 		res.status(500).json({
// 			mensagem: 'Erro ao buscar usuários'
// 		});
// 	}
// });

// app.get('/api/usuarios/:id/agendamentos', async (req, res) => {
//     try {
// 			const id = req.params.id;

// 			const [agendamentos] = await conexao.query(`
// 				SELECT
// 					agendamentos.id,
// 					usuarios.nome AS usuario,
// 					servicos.nome AS servico,
// 					servicos.preco,
// 					agendamentos.data_agendamento
// 				FROM agendamentos
// 				JOIN usuarios
// 						ON agendamentos.usuarios_id = usuarios.id
// 				JOIN servicos
// 						ON agendamentos.servicos_id = servicos.id
// 				WHERE agendamentos.usuarios_id = ?
// 				ORDER BY agendamentos.data_agendamento ASC
// 			`, [id]);

// 			res.json(agendamentos);
//     } catch (erro) {
// 			console.error(erro);

// 			res.status(500).json({
// 				mensagem: 'Erro ao buscar agendamentos do usuário'
// 			});
//     }
// });

// app.post('/api/usuarios', async (req, res) => {
// 	try {
// 		const nome = req.body.nome;
// 		const email = req.body.email;
// 		const senha = req.body.senha;

// 		if(!nome || !email || !senha){
// 			return res.status(400).json({
// 				mensagem: 'Nome, email e senha são obrigatórios'
// 			});
// 		}

// 		const [resultado] = await conexao.query(
// 			'INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)',
// 			[nome, email, senha]
// 		);

// 		res.status(201).json({
// 			mensagem: 'Usuário cadastrado com sucesso',
// 			id: resultado.insertId,
// 			nome: nome,
// 			email: email
// 		});
// 	} catch (erro) {
// 		console.error(erro);

// 		res.status(500).json({
// 			mensagem: 'Erro ao cadastrar usuário'
// 		});
// 	}
// });

// app.get('/api/servicos', async (req, res) => {
// 	try {
// 		const [servicos] = await conexao.query(
// 			'SELECT id, nome, preco, ativo FROM servicos WHERE ativo = true ORDER BY nome ASC'
// 		);

// 		res.json(servicos);
// 	} catch (erro) {
// 		console.error(erro);

// 		res.status(500).json({
// 			mensagem: 'Erro ao buscar serviços'
// 		});
// 	}
// });

// app.get('/api/servicos/:id', async (req, res) => {
// 	try {
// 		const id = req.params.id;

// 		const [servicos] = await conexao.query(
// 			'SELECT id, nome, preco, ativo FROM servicos WHERE id = ?',
// 			[id]
// 		);

// 		if (servicos.length === 0) {
// 			return res.status(404).json({
// 				mensagem: 'Serviço não encontrado'
// 			});
// 		}

// 		res.json(servicos[0]);
// 	} catch (erro) {
// 		console.error(erro);

// 		res.status(500).json({
// 			mensagem: 'Erro ao buscar serviço'
// 		});
// 	}
// });

// app.post('/api/servicos', async (req, res) => {
// 	try {
// 		const nome = req.body.nome;
// 		const preco = req.body.preco;

// 		if (!nome || preco === undefined) {
// 			return res.status(400).json({
// 				mensagem: 'Nome e preço são obrigatórios'
// 			});
// 		}

// 		const [resultado] = await conexao.query(
// 			'INSERT INTO servicos (nome, preco, ativo) VALUES (?, ?, true)',
// 			[nome, preco]
// 		);

// 		res.status(201).json({
// 			mensagem: 'Serviço cadastrado com sucesso',
// 			id: resultado.insertId,
// 			nome: nome,
// 			preco: preco,
// 			ativo: true
// 		});
// 	} catch (erro) {
// 		console.error(erro);

// 		res.status(500).json({
// 			mensagem: 'Erro ao cadastrar serviço'
// 		});
// 	}
// });

// app.put('/api/servicos/:id', async (req, res) => {
//     try {
// 			const id = req.params.id;
// 			const nome = req.body.nome;
// 			const preco = req.body.preco;

// 			if (!nome || preco === undefined) {
// 				return res.status(400).json({
// 					mensagem: 'Nome e preço são obrigatórios'
// 				});
// 			}

// 			const [resultado] = await conexao.query(
// 				'UPDATE servicos SET nome = ?, preco = ? WHERE id = ?',
// 				[nome, preco, id]
// 			);

// 			if (resultado.affectedRows === 0) {
// 				return res.status(404).json({
// 					mensagem: 'Serviço não encontrado'
// 				});
// 			}

// 			res.json({
// 				mensagem: 'Serviço atualizado com sucesso',
// 				id: Number(id),
// 				nome: nome,
// 				preco: preco
// 			});
//     } catch (erro) {
// 			console.error(erro);

// 			res.status(500).json({
// 				mensagem: 'Erro ao atualizar serviço'
// 			});
//     }
// });

// app.delete('/api/servicos/:id', async (req, res) => {
//     try {
// 			const id = req.params.id;

// 			const [resultado] = await conexao.query(
// 				'UPDATE servicos SET ativo = false WHERE id = ?',
// 				[id]
// 			);

// 			if (resultado.affectedRows === 0) {
// 				return res.status(404).json({
// 					mensagem: 'Serviço não encontrado'
// 				});
// 			}

// 			res.json({
// 				mensagem: 'Serviço inativado com sucesso'
// 			});
//     } catch (erro) {
// 			console.error(erro);

// 			res.status(500).json({
// 				mensagem: 'Erro ao inativar serviço'
// 			});
//     }
// });

// app.get('/api/servicos/:id/agendamentos', async (req, res) => {
//     try {
// 			const id = req.params.id;

// 			const [agendamentos] = await conexao.query(`
// 					SELECT
// 						agendamentos.id,
// 						usuarios.nome AS usuario,
// 						servicos.nome AS servico,
// 						servicos.preco,
// 						agendamentos.data_agendamento
// 					FROM agendamentos
// 					JOIN usuarios
// 						ON agendamentos.usuarios_id = usuarios.id
// 					JOIN servicos
// 						ON agendamentos.servicos_id = servicos.id
// 					WHERE agendamentos.servicos_id = ?
// 					ORDER BY agendamentos.data_agendamento ASC
// 			`, [id]);

// 			res.json(agendamentos);
//     } catch (erro) {
// 			console.error(erro);

// 			res.status(500).json({
// 				mensagem: 'Erro ao buscar agendamentos do serviço'
// 			});
//     }
// });

// app.get('/api/agendamentos', async (req, res) => {
// 	try {
// 		const agendamentos = await conexao.query(
// 			`SELECT
// 				agendamentos.id,
// 				usuarios.nome AS usuario,
// 				servicos.nome AS servico,
// 				servicos.preco,
// 				agendamentos.data_agendamento
// 			FROM agendamentos
// 			JOIN usuarios
// 				ON agendamentos.usuarios_id = usuarios.id
// 			JOIN servicos
// 				ON agendamentos.servicos_id = servicos.id
// 			ORDER BY agendamentos.data_agendamento ASC`
// 		);

// 		res.json(agendamentos[0]);
// 	} catch (erro) {
// 		console.error(erro);

// 		res.status(500).json({
// 				mensagem: 'Erro ao buscar agendamentos'
// 		});
// 	}
// });

// app.get('/api/agendamentos/:id', async (req, res) => {
//     try {
// 			const id = req.params.id;

// 			const [agendamentos] = await conexao.query(`
// 				SELECT
// 					agendamentos.id,
// 					usuarios.nome AS usuario,
// 					servicos.nome AS servico,
// 					servicos.preco,
// 					agendamentos.data_agendamento
// 				FROM agendamentos
// 				JOIN usuarios
// 					ON agendamentos.usuarios_id = usuarios.id
// 				JOIN servicos
// 					ON agendamentos.servicos_id = servicos.id
// 				WHERE agendamentos.id = ?
// 			`, [id]);

// 			if (agendamentos.length === 0) {
// 				return res.status(404).json({
// 					mensagem: 'Agendamento não encontrado'
// 				});
// 			}

// 			res.json(agendamentos[0]);
//     } catch (erro) {
// 			console.error(erro);

// 			res.status(500).json({
// 				mensagem: 'Erro ao buscar agendamento'
// 			});
//     }
// });

// app.delete('/api/agendamentos/:id', async (req, res) => {
//     try {
//         const id = req.params.id;

//         const [resultado] = await conexao.query(
//             'DELETE FROM agendamentos WHERE id = ?',
//             [id]
//         );

//         if (resultado.affectedRows === 0) {
//             return res.status(404).json({
//                 mensagem: 'Agendamento não encontrado'
//             });
//         }

//         res.json({
//             mensagem: 'Agendamento removido com sucesso'
//         });
//     } catch (erro) {
//         console.error(erro);

//         res.status(500).json({
//             mensagem: 'Erro ao remover agendamento'
//         });
//     }
// });

// app.post('/api/agendamentos', async (req, res) => {
//     try {
// 			console.log(req.body);
// 			const data_agendamento = req.body.data_agendamento;
// 			const usuario_id = req.body.usuarios_id;
// 			const servico_id = req.body.servicos_id;

// 			if (!data_agendamento || !usuario_id || !servico_id) {
// 				return res.status(400).json({
// 					mensagem: 'Data, usuário e serviço são obrigatórios'
// 				});
// 			}

// 			const [usuarios] = await conexao.query(
// 				'SELECT id FROM usuarios WHERE id = ?',
// 				[usuario_id]
// 			);

//         if (usuarios.length === 0) {
// 					return res.status(404).json({
// 						mensagem: 'Usuário não encontrado'
// 					});
//         }

//         const [servicos] = await conexao.query(
// 					'SELECT id FROM servicos WHERE id = ? AND ativo = true',
// 					[servico_id]
//         );

//         if (servicos.length === 0) {
// 					return res.status(404).json({
// 						mensagem: 'Serviço não encontrado ou inativo'
// 					});
//         }

// 			const [resultado] = await conexao.query(
// 				`INSERT INTO agendamentos
// 				(data_agendamento, usuarios_id, servicos_id)
// 				VALUES (?, ?, ?)`,
// 				[data_agendamento, usuario_id, servico_id]
// 			);

// 			res.status(201).json({
// 				mensagem: 'Agendamento cadastrado com sucesso',
// 				id: resultado.insertId,
// 				data_agendamento: data_agendamento,
// 				usuario_id: usuario_id,
// 				servico_id: servico_id
// 			});
//     } catch (erro) {
// 			console.error(erro);

// 			res.status(500).json({
// 				mensagem: 'Erro ao cadastrar agendamento'
// 			});
//     }
// });

// app.get('/api/usuarios/:id', async (req, res) => {
// 	try {
// 		const id = req.params.id;

// 		const usuarios = await conexao.query(
// 			'SELECT id, nome, email FROM usuarios WHERE id = ?',
// 			[id]
// 		);

// 		if (usuarios[0].length === 0) {
// 			return res.status(404).json({
// 					mensagem: 'Usuário não encontrado'
// 			});
// 		}

// 		res.json(usuarios[0]);
// 	} 
// 	catch (erro) {
// 		console.error(erro);

// 		res.status(500).json({
// 			mensagem: 'Erro ao buscar usuário'
// 		});
// 	}
// });

// app.put('/api/usuarios/:id', async (req, res) => {
// 	try {
// 		const id = req.params.id;
// 		const nome = req.body.nome;
// 		const email = req.body.email;

// 		if (!nome || !email) {
// 			return res.status(400).json({
// 				mensagem: 'Nome e email são obrigatórios'
// 			});
// 		}

// 		const [resultado] = await conexao.query(
// 			'UPDATE usuarios SET nome = ?, email = ? WHERE id = ?',
// 			[nome, email, id]
// 		);

// 		if (resultado.affectedRows === 0) {
// 			return res.status(404).json({
// 				mensagem: 'Usuário não encontrado'
// 			});
// 		}

// 		res.json({
// 			mensagem: 'Usuário atualizado com sucesso',
// 			id: Number(id),
// 			nome: nome,
// 			email: email
// 		});
// 	} catch (erro) {
// 		console.error(erro);

// 		res.status(500).json({
// 			mensagem: 'Erro ao atualizar usuário'
// 		});
// 	}
// });

// app.delete('/api/usuarios/:id', async (req, res) => {
// 	try {
// 		const id = req.params.id;

// 		const [resultado] = await conexao.query(
// 			'DELETE FROM usuarios WHERE id = ?',
// 			[id]
// 		);

// 		if (resultado.affectedRows === 0) {
// 			return res.status(404).json({
// 				mensagem: 'Usuário não encontrado'
// 			});
// 		}

// 		res.json({
// 			mensagem: 'Usuário removido com sucesso'
// 		});
// 	} catch (erro) {
// 		console.error(erro);

// 		res.status(500).json({
// 			mensagem: 'Erro ao remover usuário'
// 		});
// 	}
// });

// app.listen(3000, () => {
//     console.log('Servidor rodando em http://localhost:3000');
// });