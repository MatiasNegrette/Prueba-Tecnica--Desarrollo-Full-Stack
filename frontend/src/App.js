import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [roles, setRoles] = useState([]);
  const [nuevaDescripcion, setNuevaDescripcion] = useState('');
  const [error, setError] = useState(null);

  const API_URL = 'http://localhost:3000/api/roles';

  // Temporalmente para probar, pegamos el token que te dio Postman
const TOKEN_DE_PRUEBA = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjdWlsIjoiMjAxMjM0NTY3ODkiLCJyb2xJZCI6MSwiaWF0IjoxNzc0NTUyODk3LCJleHAiOjE3NzQ1NjAwOTd9.4XqlVipYzYlAX8Gqf8lBQ6SqsuZXhuFVkYgfi4KTaWY";

  // Obtener roles al cargar
  useEffect(() => {
    cargarRoles();
  }, []);

  const cargarRoles = async () => {
    try {
      const res = await axios.get(API_URL);
      setRoles(res.data);
    } catch (err) {
      setError('Error al conectar con el Backend');
    }
  };

  const agregarRol = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        API_URL, 
        { descripcion: nuevaDescripcion }, 
        { 
          headers: { 'Authorization': `Bearer ${TOKEN_DE_PRUEBA}` } // Enviar token
        }
      );
      setNuevaDescripcion('');
      cargarRoles(); 
      alert('✅ Rol creado con éxito');
    } catch (err) {
      console.error(err);
      alert('❌ Error al crear: ¿Tu token es de Admin?');
    }
  };

  const borrarRol = async (id) => {
    if (window.confirm('¿Eliminar este rol?')) {
      try {
        await axios.delete(`${API_URL}/${id}`, {
          headers: { 'Authorization': `Bearer ${TOKEN_DE_PRUEBA}` } // Enviar token
        });
        cargarRoles();
      } catch (err) {
        console.error(err);
        alert('❌ Error al eliminar: No autorizado');
      }
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h1 style={{ color: '#0056b3' }}>UTN - Gestión de Roles</h1>

      {/* Formulario */}
      <div style={{ background: '#f8f9fa', padding: '20px', borderRadius: '10px', marginBottom: '20px' }}>
        <form onSubmit={agregarRol}>
          <input 
            type="text" 
            placeholder="Nueva descripción (ej: EDITOR)" 
            value={nuevaDescripcion}
            onChange={(e) => setNuevaDescripcion(e.target.value)}
            style={{ padding: '10px', width: '70%', borderRadius: '5px', border: '1px solid #ccc' }}
            required
          />
          <button type="submit" style={{ padding: '10px 20px', marginLeft: '10px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
            Agregar Rol
          </button>
        </form>
      </div>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {/* Tabla */}
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#0056b3', color: 'white' }}>
            <th style={{ padding: '10px' }}>ID</th>
            <th style={{ padding: '10px' }}>Descripción</th>
            <th style={{ padding: '10px' }}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {roles.map(rol => (
            <tr key={rol.id} style={{ borderBottom: '1px solid #ddd', textAlign: 'center' }}>
              <td style={{ padding: '10px' }}>{rol.id}</td>
              <td style={{ padding: '10px' }}>{rol.descripcion}</td>
              <td style={{ padding: '10px' }}>
                <button onClick={() => borrarRol(rol.id)} style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '3px', cursor: 'pointer' }}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;