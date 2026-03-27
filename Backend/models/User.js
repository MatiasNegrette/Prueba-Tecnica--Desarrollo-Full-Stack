const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Role = require('./Role'); // Importamos el modelo de Rol para relacionarlos

const User = sequelize.define('User', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    cuil: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    rol_id: {
        type: DataTypes.INTEGER,
        references: {
            model: Role,
            key: 'id'
        }
    }
}, {
    tableName: 'usuarios',
    timestamps: false
});

// Definimos la relación: Un Usuario PERTENECE a un Rol
User.belongsTo(Role, { foreignKey: 'rol_id' });
Role.hasMany(User, { foreignKey: 'rol_id' });

module.exports = User;