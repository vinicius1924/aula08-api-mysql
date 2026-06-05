const jwt = require('jsonwebtoken');

function autenticarToken(req, res, next) {
	const authHeader = req.headers.authorization;

	if (!authHeader) {
		return res.status(401).json({
			mensagem: 'Token não enviado'
		});
	}

	const partes = authHeader.split(' ');

	if (partes.length !== 2) {
		return res.status(401).json({
			mensagem: 'Token mal formatado'
		});
	}

	const esquema = partes[0];
	const token = partes[1];

	if (esquema !== 'Bearer') {
		return res.status(401).json({
			mensagem: 'Formato de token inválido'
		});
	}

	try {
		const usuario = jwt.verify(token, process.env.JWT_SECRET);

		req.usuario = usuario;

		next();
	} catch (erro) {
		return res.status(403).json({
			mensagem: 'Token inválido ou expirado'
		});
	}
}

module.exports = {
	autenticarToken
};