const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const postsPath = path.join(__dirname, '../data/posts.json');

// Función auxiliar para leer posts
function readPosts() {
  if (!fs.existsSync(postsPath)) {
    fs.writeFileSync(postsPath, JSON.stringify([]));
  }
  return JSON.parse(fs.readFileSync(postsPath, 'utf8'));
}

// Función auxiliar para guardar posts
function savePosts(posts) {
  fs.writeFileSync(postsPath, JSON.stringify(posts, null, 2));
}

// 📌 Lista de artículos con paginador
router.get('/blog', (req, res) => {
  const postsData = readPosts();

  const perPage = 5; // artículos por página
  const page = parseInt(req.query.page) || 1;
  const totalPosts = postsData.length;
  const totalPages = Math.ceil(totalPosts / perPage);

  const start = (page - 1) * perPage;
  const end = start + perPage;
  const paginatedPosts = postsData.slice(start, end);

  res.render('blog', {
    title: 'Blog de Maydelin',
    posts: paginatedPosts,
    currentPage: page,
    totalPages: totalPages
  });
});

// 📌 Formulario nuevo artículo
router.get('/blog/new', (req, res) => {
  res.render('newPost', { title: 'Nuevo artículo' });
});

// 📌 Guardar nuevo artículo
router.post('/blog/new', (req, res) => {
  const postsData = readPosts();

  const newPost = {
    id: postsData.length + 1,
    title: req.body.title,
    date: new Date().toISOString().split('T')[0],
    content: req.body.content,
    comments: [],
    views: 0
  };

  postsData.push(newPost);
  savePosts(postsData);

  res.redirect('/blog');
});

// 📌 Vista individual con contador de visitas
router.get('/blog/:id', (req, res) => {
  const postsData = readPosts();
  const post = postsData.find(p => p.id === Number(req.params.id));

  if (post) {
    if (typeof post.views !== 'number') post.views = 0;
    if (!Array.isArray(post.comments)) post.comments = [];

    post.views += 1;
    savePosts(postsData);

    res.render('post', { title: post.title, post });
  } else {
    res.status(404).send('Artículo no encontrado');
  }
});

// 📌 Editar artículo
router.get('/blog/:id/edit', (req, res) => {
  const postsData = readPosts();
  const post = postsData.find(p => p.id === Number(req.params.id));

  if (post) {
    res.render('editPost', { title: 'Editar artículo', post });
  } else {
    res.status(404).send('Artículo no encontrado');
  }
});

router.post('/blog/:id/edit', (req, res) => {
  const postsData = readPosts();
  const index = postsData.findIndex(p => p.id === Number(req.params.id));

  if (index !== -1) {
    postsData[index].title = req.body.title;
    postsData[index].content = req.body.content;
    savePosts(postsData);
    res.redirect('/blog/' + req.params.id);
  } else {
    res.status(404).send('Artículo no encontrado');
  }
});

// 📌 Eliminar artículo
router.post('/blog/:id/delete', (req, res) => {
  let postsData = readPosts();
  postsData = postsData.filter(p => p.id !== Number(req.params.id));
  savePosts(postsData);
  res.redirect('/blog');
});

// 📌 Añadir comentario
router.post('/blog/:id/comment', (req, res) => {
  const postsData = readPosts();
  const post = postsData.find(p => p.id === Number(req.params.id));

  if (post) {
    if (!Array.isArray(post.comments)) post.comments = [];

    const newComment = {
      author: req.body.author || "Anónimo",
      text: req.body.text,
      date: new Date().toISOString().split('T')[0]
    };

    post.comments.push(newComment);
    savePosts(postsData);
    res.redirect('/blog/' + req.params.id);
  } else {
    res.status(404).send('Artículo no encontrado');
  }
});

// 📌 Ranking de artículos más vistos
router.get('/blog/top', (req, res) => {
  const postsData = readPosts();

  postsData.forEach(p => {
    if (typeof p.views !== 'number') p.views = 0;
    if (!Array.isArray(p.comments)) p.comments = [];
  });

  const topPosts = [...postsData].sort((a, b) => b.views - a.views);

  res.render('topPosts', { title: 'Artículos más vistos', posts: topPosts });
});

// 📌 Buscador interno
router.get('/blog/search', (req, res) => {
  const postsData = readPosts();
  const query = (req.query.q || "").toLowerCase();

  postsData.forEach(p => {
    if (typeof p.views !== 'number') p.views = 0;
    if (!Array.isArray(p.comments)) p.comments = [];
  });

  const results = postsData.filter(post =>
    post.title.toLowerCase().includes(query) ||
    post.content.toLowerCase().includes(query)
  );

  res.render('searchResults', { title: 'Resultados de búsqueda', query, posts: results });
});

module.exports = router;
