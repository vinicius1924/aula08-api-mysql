const conexao = require('../database/conexao');

async function listarAgendamentos(req, res) {
    try {
        const [agendamentos] = await conexao.query(`
            SELECT
                agendamentos.id,
                usuarios.nome AS usuario,
                servicos.nome AS servico,
                servicos.preco,
                agendamentos.data_agendamento
            FROM agendamentos
            JOIN usuarios
                ON agendamentos.usuarios_id = usuarios.id
            JOIN servicos
                ON agendamentos.servicos_id = servicos.id
            ORDER BY agendamentos.data_agendamento ASC
        `);

        res.json(agendamentos);
    } catch (erro) {
        console.error(erro);

        res.status(500).json({
            mensagem: 'Erro ao buscar agendamentos'
        });
    }
}

async function buscarAgendamentoPorId(req, res) {
    try {
        const id = req.params.id;

        const [agendamentos] = await conexao.query(`
            SELECT
                agendamentos.id,
                usuarios.nome AS usuario,
                servicos.nome AS servico,
                servicos.preco,
                agendamentos.data_agendamento
            FROM agendamentos
            JOIN usuarios
                ON agendamentos.usuarios_id = usuarios.id
            JOIN servicos
                ON agendamentos.servicos_id = servicos.id
            WHERE agendamentos.id = ?
        `, [id]);

        if (agendamentos.length === 0) {
            return res.status(404).json({
                mensagem: 'Agendamento não encontrado'
            });
        }

        res.json(agendamentos[0]);
    } catch (erro) {
        console.error(erro);

        res.status(500).json({
            mensagem: 'Erro ao buscar agendamento'
        });
    }
}

async function cadastrarAgendamento(req, res) {
    try {
        const data_agendamento = req.body.data_agendamento;
        const usuario_id = req.body.usuario_id;
        const servico_id = req.body.servico_id;

        if (!data_agendamento) {
            return res.status(400).json({
                mensagem: 'Data do agendamento é obrigatória'
            });
        }

        if (!usuario_id) {
            return res.status(400).json({
                mensagem: 'Usuário é obrigatório'
            });
        }

        if (!servico_id) {
            return res.status(400).json({
                mensagem: 'Serviço é obrigatório'
            });
        }

        const [usuarios] = await conexao.query(
            'SELECT id FROM usuarios WHERE id = ?',
            [usuario_id]
        );

        if (usuarios.length === 0) {
            return res.status(404).json({
                mensagem: 'Usuário não encontrado'
            });
        }

        const [servicos] = await conexao.query(
            'SELECT id FROM servicos WHERE id = ? AND ativo = true',
            [servico_id]
        );

        if (servicos.length === 0) {
            return res.status(404).json({
                mensagem: 'Serviço não encontrado ou inativo'
            });
        }

        const [resultado] = await conexao.query(
            `INSERT INTO agendamentos
            (data_agendamento, usuario_id, servico_id)
            VALUES (?, ?, ?)`,
            [data_agendamento, usuario_id, servico_id]
        );

        res.status(201).json({
            mensagem: 'Agendamento cadastrado com sucesso',
            id: resultado.insertId,
            data_agendamento: data_agendamento,
            usuario_id: usuario_id,
            servico_id: servico_id
        });
    } catch (erro) {
        console.error(erro);

        res.status(500).json({
            mensagem: 'Erro ao cadastrar agendamento'
        });
    }
}

async function removerAgendamento(req, res) {
    try {
        const id = req.params.id;

        const [resultado] = await conexao.query(
            'DELETE FROM agendamentos WHERE id = ?',
            [id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Agendamento não encontrado'
            });
        }

        res.json({
            mensagem: 'Agendamento removido com sucesso'
        });
    } catch (erro) {
        console.error(erro);

        res.status(500).json({
            mensagem: 'Erro ao remover agendamento'
        });
    }
}

async function listarAgendamentosPorUsuario(req, res) {
    try {
        const id = req.params.id;

        const [agendamentos] = await conexao.query(`
            SELECT
                agendamentos.id,
                usuarios.nome AS usuario,
                servicos.nome AS servico,
                servicos.preco,
                agendamentos.data_agendamento
            FROM agendamentos
            JOIN usuarios
                ON agendamentos.usuarios_id = usuarios.id
            JOIN servicos
                ON agendamentos.servicos_id = servicos.id
            WHERE agendamentos.usuarios_id = ?
            ORDER BY agendamentos.data_agendamento ASC
        `, [id]);

        res.json(agendamentos);
    } catch (erro) {
        console.error(erro);

        res.status(500).json({
            mensagem: 'Erro ao buscar agendamentos do usuário'
        });
    }
}

async function listarAgendamentosPorServico(req, res) {
    try {
        const id = req.params.id;

        const [agendamentos] = await conexao.query(`
            SELECT
                agendamentos.id,
                usuarios.nome AS usuario,
                servicos.nome AS servico,
                servicos.preco,
                agendamentos.data_agendamento
            FROM agendamentos
            JOIN usuarios
                ON agendamentos.usuarios_id = usuarios.id
            JOIN servicos
                ON agendamentos.servicos_id = servicos.id
            WHERE agendamentos.servicos_id = ?
            ORDER BY agendamentos.data_agendamento ASC
        `, [id]);

        res.json(agendamentos);
    } catch (erro) {
        console.error(erro);

        res.status(500).json({
            mensagem: 'Erro ao buscar agendamentos do serviço'
        });
    }
}

module.exports = {
    listarAgendamentos,
    buscarAgendamentoPorId,
    cadastrarAgendamento,
    removerAgendamento,
    listarAgendamentosPorUsuario,
    listarAgendamentosPorServico
};