const express = require('express');
const router = express.Router();

router.get('/about', (req, res) => {
  res.render('about', { title: 'Sobre Maydelin' });
});

module.exports = router;
