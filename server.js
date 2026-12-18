const express = require('express');
const path = require('path');
const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve arquivos estáticos (CSS, imagens, etc.) da pasta public/
app.use(express.static(path.join(__dirname, 'public')));

const nomeSistema = 'Portal Express EJS';

app.get('/', (req, res) => {
  res.render('index', {
    nomeSistema,
    titulo: 'Página Inicial',
    paginaAtual: '/'
  });
});

app.get('/sobre', (req, res) => {
  res.render('sobre', {
    nomeSistema,
    titulo: 'Sobre o Projeto',
    paginaAtual: '/sobre'
  });
});

app.get('/contato', (req, res) => {
  res.render('contato', {
    nomeSistema,
    titulo: 'Contato',
    paginaAtual: '/contato'
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});