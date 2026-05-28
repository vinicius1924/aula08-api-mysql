const express = require('express');
const usuariosRoutes = require('./routes/usuarios.routes');
const servicosRoutes = require('./routes/servicos.routes');
const agendamentosRoutes = require('./routes/agendamentos.routes');
const authRoutes = require('./routes/auth.routes');

const app = express();

app.use(express.json());
app.use(express.static('public'));

app.get('/', (req, res) => {
	res.send('API organizada funcionando');
});

app.use('/api', usuariosRoutes);
app.use('/api', servicosRoutes);
app.use('/api', agendamentosRoutes);
app.use('/api', authRoutes);

module.exports = app;