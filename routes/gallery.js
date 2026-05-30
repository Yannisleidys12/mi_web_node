const express = require('express');
const router = express.Router();

router.get('/gallery', (req, res) => {
  res.render('gallery', { title: 'Galería de Maydelin' });
});

module.exports = router;
