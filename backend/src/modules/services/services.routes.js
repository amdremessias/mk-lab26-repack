const express = require('express');
const router = express.Router();
const { query: dbQuery } = require('../../config/database');

// Listar todas as categorias de serviço
router.get('/', async (req, res) => {
  try {
    const result = await dbQuery('SELECT * FROM service_categories WHERE is_active = true ORDER BY name ASC');
    return res.json({ success: true, data: result.rows });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Erro ao buscar categorias' });
  }
});

module.exports = router;
