const express = require('express');
const router = express.Router();
const roleController = require('../controllers/roleController');

// Listar todos
router.get('/', roleController.getAllRoles);

// Crear uno
router.post('/', roleController.createRole);

// Editar uno (usamos :id como parámetro dinámico)
router.put('/:id', roleController.updateRole);

// Eliminar uno
router.delete('/:id', roleController.deleteRole);

module.exports = router;