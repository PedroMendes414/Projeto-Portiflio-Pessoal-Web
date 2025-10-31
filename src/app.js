const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const axios = require('axios');

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../views'));
app.use(express.static(path.join(__dirname, '../public')));
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(cookieParser());

// Middleware para verificar autenticação
function authMiddleware(req, res, next) {
  const token = req.cookies.token;
  if (!token) return res.redirect('/login');
  req.token = token;
  next();
}

// Home redireciona para artigos
app.get('/', (req, res) => {
  res.redirect('/articles');
});

// Login
app.get('/login', (req, res) => {
  res.render('login', { error: null });
});

app.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const response = await axios.post('http://localhost:3000/users/login', { username, password });
    res.cookie('token', response.data.token);
    res.redirect('/articles');
  } catch (err) {
    res.render('login', { error: 'Credenciais inválidas.' });
  }
});

// Registro
app.get('/register', (req, res) => {
  res.render('register', { error: null });
});

app.post('/register', async (req, res) => {
  try {
    const { username, password, role } = req.body;
    await axios.post('http://localhost:3000/users/register', { username, password, role });
    res.redirect('/login');
  } catch (err) {
    res.render('register', { error: 'Usuário já existe ou dados inválidos.' });
  }
});


// Listar artigos (tabela)
app.get('/articles', authMiddleware, async (req, res) => {
  try {
    const response = await axios.get('http://localhost:3000/articles', {
      headers: { Authorization: `Bearer ${req.token}` }
    });
    res.render('articles', { articles: response.data, error: null });
  } catch (err) {
    res.render('articles', { articles: [], error: 'Erro ao buscar artigos.' });
  }
});

// Busca de artigos por título (DEVE vir antes de /articles/:id)
app.get('/articles/search', authMiddleware, async (req, res) => {
  const q = req.query.q || '';
  try {
    const response = await axios.get('http://localhost:3000/articles/search?q=' + encodeURIComponent(q), {
      headers: { Authorization: `Bearer ${req.token}` }
    });
    res.render('articles', { articles: response.data, error: null });
  } catch (err) {
    res.render('articles', { articles: [], error: 'Erro ao buscar artigos.' });
  }
});

// Página de cadastro de artigo (DEVE vir antes de /articles/:id)
app.get('/articles/new', authMiddleware, (req, res) => {
  res.render('new_article', { error: null });
});

app.post('/articles', authMiddleware, async (req, res) => {
  try {
    const { title, content, imageUrl } = req.body;
    const articleData = { title, content };
    if (imageUrl && imageUrl.trim() !== '') {
      articleData.imageUrl = imageUrl.trim();
    }
    await axios.post('http://localhost:3000/articles', articleData, {
      headers: { Authorization: `Bearer ${req.token}` }
    });
    res.redirect('/articles');
  } catch (err) {
    res.render('new_article', { error: 'Título e conteúdo são obrigatórios.' });
  }
});

// Ver detalhes do artigo (rota com parâmetro deve vir POR ÚLTIMO)
app.get('/articles/:id', authMiddleware, async (req, res) => {
  try {
    const articleId = req.params.id;
    const response = await axios.get(`http://localhost:3000/articles/${articleId}`, {
      headers: { Authorization: `Bearer ${req.token}` }
    });
    res.render('article_details', { article: response.data, error: null });
  } catch (err) {
    console.error('Erro ao buscar artigo:', err.message);
    let errorMessage = 'Artigo não encontrado ou sem permissão.';
    if (err.response) {
      if (err.response.status === 404) {
        errorMessage = 'Artigo não encontrado.';
      } else if (err.response.status === 401 || err.response.status === 403) {
        errorMessage = 'Sem permissão para visualizar este artigo.';
      }
    }
    res.render('article_details', { article: null, error: errorMessage });
  }
});

// Remover artigo
app.post('/articles/:id/delete', authMiddleware, async (req, res) => {
  try {
    await axios.delete(`http://localhost:3000/articles/${req.params.id}`, {
      headers: { Authorization: `Bearer ${req.token}` }
    });
    res.redirect('/articles');
  } catch (err) {
    res.render('articles', { articles: [], error: 'Sem permissão ou artigo não encontrado.' });
  }
});

// Logout
app.get('/logout', (req, res) => {
  res.clearCookie('token');
  res.redirect('/login');
});

app.listen(4000, () => {
  console.log('App rodando na porta 4000');
});
