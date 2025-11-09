import { useState } from 'react';
import usuariosData from '../../data/usuarios.json';
import Registro from './Registro';
import './Login.css';

function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [mostrarRegistro, setMostrarRegistro] = useState(false);
  const [mensajeExito, setMensajeExito] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Verificar campos vacíos
    if (!username || !password) {
      setError('⚠️ Por favor completa todos los campos');
      return;
    }

    // 1. Buscar en profesores (archivo JSON)
    const profesor = usuariosData.profesores.find(
      u => u.username === username && u.password === password
    );

    if (profesor) {
      const userData = {
        id: profesor.id,
        username: profesor.username,
        tipo: profesor.tipo,
        nombre: profesor.nombre,
        email: profesor.email
      };
      localStorage.setItem('usuario', JSON.stringify(userData));
      onLogin(userData);
      return;
    }

    // 2. Buscar en estudiantes (localStorage)
    const estudiantesGuardados = JSON.parse(localStorage.getItem('estudiantes') || '[]');
    const estudiante = estudiantesGuardados.find(
      u => u.username === username && u.password === password
    );

    if (estudiante) {
      const userData = {
        id: estudiante.id,
        username: estudiante.username,
        tipo: estudiante.tipo,
        nombre: estudiante.nombre,
        email: estudiante.email
      };
      localStorage.setItem('usuario', JSON.stringify(userData));
      onLogin(userData);
      return;
    }

    // 3. Verificar si el usuario existe pero la contraseña es incorrecta
    const usuarioExisteProfesor = usuariosData.profesores.some(u => u.username === username);
    const usuarioExisteEstudiante = estudiantesGuardados.some(u => u.username === username);

    if (usuarioExisteProfesor || usuarioExisteEstudiante) {
      setError('🔒 Contraseña incorrecta. Intenta nuevamente.');
    } else {
      setError('❌ Usuario no encontrado. ¿Necesitas registrarte?');
    }
  };

  const handleRegistroExitoso = (username) => {
    setMostrarRegistro(false);
    setMensajeExito(`✅ ¡Registro exitoso! Ahora puedes iniciar sesión con tu usuario: ${username}`);
    setTimeout(() => setMensajeExito(''), 5000);
  };

  // Si está en modo registro, mostrar el componente de registro
  if (mostrarRegistro) {
    return (
      <Registro 
        onVolverLogin={() => setMostrarRegistro(false)}
        onRegistroExitoso={handleRegistroExitoso}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        {/* Icono del cerebro */}
        <div className="text-center mb-6">
          <div className="text-7xl mb-4 animate-pulse">🧠</div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">NeuroSim</h1>
          <p className="text-gray-600">Sistema de Aprendizaje del Cerebro</p>
        </div>

        {/* Mensaje de éxito */}
        {mensajeExito && (
          <div className="mb-4 p-4 bg-green-50 border-l-4 border-green-500 rounded">
            <p className="text-green-700 text-sm">{mensajeExito}</p>
          </div>
        )}

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Usuario
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition"
              placeholder="Ingresa tu usuario"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Contraseña
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition"
              placeholder="Ingresa tu contraseña"
            />
          </div>

          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-3 rounded-lg hover:from-purple-700 hover:to-blue-700 transform hover:scale-105 transition duration-200 shadow-lg"
          >
            Iniciar Sesión
          </button>
        </form>

        {/* Botón de registro */}
        <div className="mt-6 text-center">
          <p className="text-gray-600 text-sm mb-3">
            ¿Eres estudiante y no tienes cuenta?
          </p>
          <button
            onClick={() => setMostrarRegistro(true)}
            className="w-full px-4 py-3 bg-green-500 text-white font-bold rounded-lg hover:bg-green-600 transition shadow-lg"
          >
            🎓 Registrarse
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;