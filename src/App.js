import { useState, useEffect } from 'react';
import Login from './components/auth/Login';
import Navbar from './components/layout/Navbar';
import Home from './pages/Home';
import Lobulos from './pages/Lobulos';
import SistemaLimbico from './pages/SistemaLimbico';
import SistemaNervioso from './pages/SistemaNervioso';
import ModeloCerebro3D from './components/cerebro/ModeloCerebro3D';
import EditorProfesor from './pages/EditorProfesor';

// Importar datos iniciales
import contenidoInicial from './data/contenidoCerebro.json';
import quizzesInicial from './data/quizzes.json';

function App() {
  const [usuario, setUsuario] = useState(null);
  const [paginaActual, setPaginaActual] = useState('inicio');
  
  // Estado global para contenido y quizzes (editable)
  const [contenido, setContenido] = useState(contenidoInicial);
  const [quizzes, setQuizzes] = useState(quizzesInicial);

  useEffect(() => {
    const usuarioGuardado = localStorage.getItem('usuario');
    if (usuarioGuardado) {
      setUsuario(JSON.parse(usuarioGuardado));
    }

    // Cargar datos guardados si existen
    const contenidoGuardado = localStorage.getItem('contenidoCerebro');
    const quizzesGuardados = localStorage.getItem('quizzes');
    
    if (contenidoGuardado) {
      setContenido(JSON.parse(contenidoGuardado));
    }
    if (quizzesGuardados) {
      setQuizzes(JSON.parse(quizzesGuardados));
    }
  }, []);

  const handleLogin = (userData) => {
    setUsuario(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('usuario');
    setUsuario(null);
    setPaginaActual('inicio');
  };

  const handleNavigate = (pagina) => {
    setPaginaActual(pagina);
  };

  // Funciones para actualizar contenido
  const actualizarContenido = (nuevoContenido) => {
    setContenido(nuevoContenido);
    localStorage.setItem('contenidoCerebro', JSON.stringify(nuevoContenido));
  };

  const actualizarQuizzes = (nuevosQuizzes) => {
    setQuizzes(nuevosQuizzes);
    localStorage.setItem('quizzes', JSON.stringify(nuevosQuizzes));
  };

  if (!usuario) {
    return <Login onLogin={handleLogin} />;
  }

  const renderPagina = () => {
    switch (paginaActual) {
      case 'inicio':
        return <Home usuario={usuario} onNavigate={handleNavigate} />;
      case 'cerebro3d':
        return <ModeloCerebro3D />;
      case 'lobulos':
        return <Lobulos contenidoData={contenido} quizzesData={quizzes} />;
      case 'sistema-limbico':
        return <SistemaLimbico contenidoData={contenido} quizzesData={quizzes} />;
      case 'sistema-nervioso':
        return <SistemaNervioso contenidoData={contenido} quizzesData={quizzes} />;
      case 'editor':
        return (
          <EditorProfesor 
            contenidoInicial={contenido}
            quizzesInicial={quizzes}
            onGuardarContenido={actualizarContenido}
            onGuardarQuizzes={actualizarQuizzes}
          />
        );
      default:
        return <Home usuario={usuario} onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar
        usuario={usuario}
        onLogout={handleLogout}
        onNavigate={handleNavigate}
        paginaActual={paginaActual}
      />
      {renderPagina()}
    </div>
  );
}

export default App;