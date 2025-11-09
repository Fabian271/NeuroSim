import { useState } from 'react';

function Registro({ onVolverLogin, onRegistroExitoso }) {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    username: '',
    password: '',
    confirmarPassword: ''
  });
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError(''); // Limpiar error al escribir
  };

  const validarFormulario = () => {
    // Validar campos vacíos
    if (!formData.nombre || !formData.email || !formData.username || !formData.password) {
      setError('❌ Todos los campos son obligatorios');
      return false;
    }

    // Validar nombre (mínimo 3 caracteres)
    if (formData.nombre.length < 3) {
      setError('❌ El nombre debe tener al menos 3 caracteres');
      return false;
    }

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('❌ El email no es válido');
      return false;
    }

    // Validar username (mínimo 4 caracteres, sin espacios)
    if (formData.username.length < 4) {
      setError('❌ El usuario debe tener al menos 4 caracteres');
      return false;
    }
    if (formData.username.includes(' ')) {
      setError('❌ El usuario no puede contener espacios');
      return false;
    }

    // Validar que el username no sea "profesor" o similar
    if (formData.username.toLowerCase().includes('profesor') || 
        formData.username.toLowerCase().includes('admin')) {
      setError('❌ No puedes usar palabras reservadas en el usuario');
      return false;
    }

    // Validar contraseña (mínimo 6 caracteres)
    if (formData.password.length < 6) {
      setError('❌ La contraseña debe tener al menos 6 caracteres');
      return false;
    }

    // Validar que las contraseñas coincidan
    if (formData.password !== formData.confirmarPassword) {
      setError('❌ Las contraseñas no coinciden');
      return false;
    }

    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validarFormulario()) {
      return;
    }

    setCargando(true);

    // Obtener estudiantes registrados del localStorage
    const estudiantesGuardados = JSON.parse(localStorage.getItem('estudiantes') || '[]');

    // Verificar si el username ya existe
    const usuarioExiste = estudiantesGuardados.some(
      est => est.username.toLowerCase() === formData.username.toLowerCase()
    );

    if (usuarioExiste) {
      setError('❌ Este nombre de usuario ya está registrado');
      setCargando(false);
      return;
    }

    // Verificar si el email ya existe
    const emailExiste = estudiantesGuardados.some(
      est => est.email.toLowerCase() === formData.email.toLowerCase()
    );

    if (emailExiste) {
      setError('❌ Este email ya está registrado');
      setCargando(false);
      return;
    }

    // Crear nuevo estudiante
    const nuevoEstudiante = {
      id: Date.now(), // ID único basado en timestamp
      username: formData.username,
      password: formData.password,
      tipo: 'estudiante',
      nombre: formData.nombre,
      email: formData.email,
      fechaRegistro: new Date().toISOString()
    };

    // Guardar en localStorage
    estudiantesGuardados.push(nuevoEstudiante);
    localStorage.setItem('estudiantes', JSON.stringify(estudiantesGuardados));

    // Simular delay de registro
    setTimeout(() => {
      setCargando(false);
      onRegistroExitoso(formData.username);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="text-6xl mb-4">🎓</div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Crear Cuenta</h1>
          <p className="text-gray-600">Regístrate como estudiante</p>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Nombre Completo
            </label>
            <input
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition"
              placeholder="Ej: María García"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition"
              placeholder="tu@email.com"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Usuario
            </label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition"
              placeholder="usuario123"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Contraseña
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition"
              placeholder="Mínimo 6 caracteres"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Confirmar Contraseña
            </label>
            <input
              type="password"
              name="confirmarPassword"
              value={formData.confirmarPassword}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition"
              placeholder="Repite tu contraseña"
            />
          </div>

          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={cargando}
            className={`w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-3 rounded-lg transform transition duration-200 shadow-lg ${
              cargando 
                ? 'opacity-50 cursor-not-allowed' 
                : 'hover:from-purple-700 hover:to-blue-700 hover:scale-105'
            }`}
          >
            {cargando ? '⏳ Registrando...' : '📝 Registrarse'}
          </button>
        </form>

        {/* Link para volver al login */}
        <div className="mt-6 text-center">
          <p className="text-gray-600 text-sm">
            ¿Ya tienes cuenta?{' '}
            <button
              onClick={onVolverLogin}
              className="text-purple-600 font-semibold hover:text-purple-800 transition"
            >
              Iniciar Sesión
            </button>
          </p>
        </div>

        {/* Info adicional */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <p className="text-xs text-blue-800 text-center">
            ℹ️ El registro es solo para estudiantes. Los profesores deben contactar al administrador.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Registro;