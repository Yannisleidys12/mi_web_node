const express = require('express');
const router = express.Router();

router.get('/business', (req, res) => {
  res.render('business', { title: 'Negocio de Maydelin' });
});

module.exports = router;
