const express = require('express');
const app = express(); 
const port = 3000;

// Configuración de EJS
app.set('view engine', 'ejs');
app.set('views', __dirname + '/views');

// Archivos estáticos
app.use(express.static('public'));

// ✅ Middleware para procesar formularios
app.use(express.urlencoded({ extended: true }));

// Importar rutas
const blogRoutes = require('./routes/blog');
const galleryRoutes = require('./routes/gallery');
const businessRoutes = require('./routes/business');
const aboutRoutes = require('./routes/about');
const contactRoutes = require('./routes/contact');

// Usar rutas
app.use('/', blogRoutes);
app.use('/', galleryRoutes);
app.use('/', businessRoutes);
app.use('/', aboutRoutes);
app.use('/', contactRoutes);

// ✅ Ruta raíz (Inicio)
app.get('/', (req, res) => {
  res.render('index', { title: 'Inicio de Maydelin' });
});

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});
