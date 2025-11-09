function Home({ usuario, onNavigate }) {
    const modulos = [
      {
        id: 'cerebro3d',
        titulo: 'Modelo 3D del Cerebro',
        descripcion: 'Explora un modelo interactivo en 3D del cerebro humano',
        icono: '🧠',
        color: 'from-purple-500 to-purple-700'
      },
      {
        id: 'lobulos',
        titulo: 'Lóbulos Cerebrales',
        descripcion: 'Aprende sobre los 4 lóbulos y sus funciones',
        icono: '📚',
        color: 'from-blue-500 to-blue-700'
      },
      {
        id: 'sistema-limbico',
        titulo: 'Sistema Límbico',
        descripcion: 'Descubre el centro emocional del cerebro',
        icono: '❤️',
        color: 'from-red-500 to-pink-600'
      },
      {
        id: 'sistema-nervioso',
        titulo: 'Sistema Nervioso',
        descripcion: 'Conoce la red de comunicación del cuerpo',
        icono: '⚡',
        color: 'from-yellow-500 to-orange-600'
      }
    ];
  
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 py-8">
        <div className="max-w-7xl mx-auto px-4">
          {/* Header de bienvenida */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-gray-800 mb-4">
              ¡Bienvenido, {usuario.nombre}! 👋
            </h1>
            <p className="text-xl text-gray-600">
              Explora el fascinante mundo del cerebro humano
            </p>
            {usuario.tipo === 'profesor' && (
              <div className="mt-4 inline-block px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full font-semibold">
                👨‍🏫 Modo Profesor - Puedes editar contenido
              </div>
            )}
          </div>
  
          {/* Tarjetas de módulos */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {modulos.map(modulo => (
              <div
                key={modulo.id}
                onClick={() => onNavigate(modulo.id)}
                className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer"
              >
                <div className={`h-3 bg-gradient-to-r ${modulo.color}`}></div>
                <div className="p-8">
                  <div className="text-6xl mb-4">{modulo.icono}</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-3">
                    {modulo.titulo}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {modulo.descripcion}
                  </p>
                  <button className={`w-full py-3 bg-gradient-to-r ${modulo.color} text-white rounded-lg font-semibold hover:opacity-90 transition`}>
                    Comenzar →
                  </button>
                </div>
              </div>
            ))}
          </div>
  
          {/* Estadísticas rápidas */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              📊 Tu Progreso
            </h2>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center p-6 bg-purple-50 rounded-xl">
                <div className="text-4xl font-bold text-purple-600 mb-2">0/4</div>
                <div className="text-gray-600">Módulos Completados</div>
              </div>
              <div className="text-center p-6 bg-blue-50 rounded-xl">
                <div className="text-4xl font-bold text-blue-600 mb-2">0</div>
                <div className="text-gray-600">Quiz Realizados</div>
              </div>
              <div className="text-center p-6 bg-green-50 rounded-xl">
                <div className="text-4xl font-bold text-green-600 mb-2">0%</div>
                <div className="text-gray-600">Promedio</div>
              </div>
              <div className="text-center p-6 bg-yellow-50 rounded-xl">
                <div className="text-4xl font-bold text-yellow-600 mb-2">0h</div>
                <div className="text-gray-600">Tiempo de Estudio</div>
              </div>
            </div>
          </div>
  
          {/* Sección de recursos adicionales */}
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-purple-500 to-purple-700 text-white rounded-2xl p-6 shadow-xl">
              <div className="text-4xl mb-3">📖</div>
              <h3 className="text-xl font-bold mb-2">Biblioteca</h3>
              <p className="text-purple-100">Accede a recursos educativos adicionales</p>
            </div>
            
            <div className="bg-gradient-to-br from-blue-500 to-blue-700 text-white rounded-2xl p-6 shadow-xl">
              <div className="text-4xl mb-3">🎯</div>
              <h3 className="text-xl font-bold mb-2">Objetivos</h3>
              <p className="text-blue-100">Define y sigue tus metas de aprendizaje</p>
            </div>
            
            <div className="bg-gradient-to-br from-green-500 to-green-700 text-white rounded-2xl p-6 shadow-xl">
              <div className="text-4xl mb-3">🏆</div>
              <h3 className="text-xl font-bold mb-2">Logros</h3>
              <p className="text-green-100">Desbloquea insignias y reconocimientos</p>
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  export default Home;