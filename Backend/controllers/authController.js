const User = require('../models/User');
const jwt = require('jsonwebtoken');

exports.login = async (req, res) => {
    try {
        const { cuil, password } = req.body;

        // Buscamos al usuario por CUIL
        const user = await User.findOne({ where: { cuil } });

        // Verificamos credenciales (la consigna dice que no hace falta encriptar)
        if (!user || user.password !== password) {
            return res.status(401).json({ message: 'CUIL o contraseña incorrectos' });
        }

        // Firmamos el Token (guardamos el cuil y el rol adentro)
        const token = jwt.sign(
            { cuil: user.cuil, rolId: user.rol_id },
            process.env.JWT_SECRET || 'clave_secreta_utn', 
            { expiresIn: '2h' }
        );

        res.json({
            message: 'Login exitoso',
            token,
            rolId: user.rol_id
        });
    } catch (error) {
        res.status(500).json({ message: 'Error en el servidor', error });
    }
};