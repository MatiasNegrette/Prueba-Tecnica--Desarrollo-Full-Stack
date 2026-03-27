const Role = require('../models/Role');

// Listar todos los roles
exports.getAllRoles = async (req, res) => {
    try {
        const roles = await Role.findAll();
        res.json(roles);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener roles', error });
    }
};

// Crear un nuevo rol
exports.createRole = async (req, res) => {
    try {
        const { descripcion } = req.body;
        if (!descripcion) {
            return res.status(400).json({ message: 'La descripción es obligatoria' });
        }
        const newRole = await Role.create({ descripcion });
        res.status(201).json(newRole);
    } catch (error) {
        res.status(500).json({ message: 'Error al crear el rol', error });
    }
};

// Editar un rol (PUT)
exports.updateRole = async (req, res) => {
    try {
        const { id } = req.params; // Sacamos el ID de la URL: /api/roles/:id
        const { descripcion } = req.body;

        const role = await Role.findByPk(id); // Buscamos por Primary Key

        if (!role) {
            return res.status(404).json({ message: 'Rol no encontrado' });
        }

        role.descripcion = descripcion;
        await role.save(); // Guardamos los cambios en la DB

        res.json({ message: 'Rol actualizado con éxito', role });
    } catch (error) {
        res.status(500).json({ message: 'Error al actualizar el rol', error });
    }
};

// Eliminar un rol (DELETE)
exports.deleteRole = async (req, res) => {
    try {
        const { id } = req.params;

        const role = await Role.findByPk(id);

        if (!role) {
            return res.status(404).json({ message: 'Rol no encontrado' });
        }

        await role.destroy(); // Borra el registro de la tabla
        res.json({ message: 'Rol eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ message: 'Error al eliminar el rol', error });
    }
};