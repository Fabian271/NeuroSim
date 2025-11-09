import { useState } from 'react';

function Navbar({ usuario, onLogout, onNavigate, paginaActual }) {
  const [menuAbierto, setMenuAbierto] = useState(false);

  const menuItems = [
    { id: 'inicio', nombre: 'Inicio', icono: '🏠' },
    { id: 'cerebro3d', nombre: 'Cerebro 3D', icono: '🧠' },
    { id: 'lobulos', nombre: 'Lóbulos', icono: '📚' },
    { id: 'sistema-limbico', nombre: 'Sistema Límbico', icono: '❤️' },
    { id: 'sistema-nervioso', nombre: 'Sistema Nervioso', icono: '⚡' },
  ];

  // Agregar opción de editor solo para profesores
  if (usuario.tipo === 'profesor') {
    menuItems.push({ id: 'editor', nombre: 'Editor', icono: '✏️' });
  }

  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo y título */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onNavigate('inicio')}>
            <span className="text-3xl">🧠</span>
            <div>
              <h1 className="text-xl font-bold text-gray-800">NeuroSim</h1>
              <p className="text-xs text-gray-500">{usuario.nombre}</p>
            </div>
          </div>

          {/* Menú desktop */}
          <div className="hidden md:flex items-center space-x-1">
            {menuItems.map(item => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`px-4 py-2 rounded-lg transition flex items-center space-x-2 ${
                  paginaActual === item.id
                    ? 'bg-purple-600 text-white'
                    : 'text-gray-700 hover:bg-purple-50'
                }`}
              >
                <span>{item.icono}</span>
                <span className="font-medium">{item.nombre}</span>
              </button>
            ))}
            
            <div className="ml-4 flex items-center space-x-3">
              <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-semibold">
                {usuario.tipo === 'profesor' ? '👨‍🏫' : '👨‍🎓'}
              </span>
              <button
                onClick={onLogout}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
              >
                Salir
              </button>
            </div>
          </div>

          {/* Botón menú móvil */}
          <button
            onClick={() => setMenuAbierto(!menuAbierto)}
            className="md:hidden text-gray-700"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Menú móvil */}
        {menuAbierto && (
          <div className="md:hidden pb-4">
            {menuItems.map(item => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setMenuAbierto(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-lg transition flex items-center space-x-2 mb-1 ${
                  paginaActual === item.id
                    ? 'bg-purple-600 text-white'
                    : 'text-gray-700 hover:bg-purple-50'
                }`}
              >
                <span>{item.icono}</span>
                <span>{item.nombre}</span>
              </button>
            ))}
            <button
              onClick={onLogout}
              className="w-full text-left px-4 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition mt-2"
            >
              Cerrar Sesión
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;