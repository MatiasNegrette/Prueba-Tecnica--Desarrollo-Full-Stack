const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Role = sequelize.define('Role', {
    // Sequelize crea el ID autoincremental por defecto si no lo definís, 
    // pero lo explicitamos para seguir la consigna.
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    descripcion: {
        type: DataTypes.STRING,
        allowNull: false
    }
}, {
    tableName: 'roles',
    timestamps: false // Para que no pida las columnas createdAt y updatedAt
});

module.exports = Role;