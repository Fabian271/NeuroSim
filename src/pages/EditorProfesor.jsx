import { useState, useEffect } from 'react';

function EditorProfesor({ contenidoInicial, quizzesInicial, onGuardarContenido, onGuardarQuizzes }) {
  const [seccionActual, setSeccionActual] = useState('lobulos');
  const [contenido, setContenido] = useState(contenidoInicial);
  const [quizzes, setQuizzes] = useState(quizzesInicial);
  const [itemEditando, setItemEditando] = useState(null);
  const [modoEdicion, setModoEdicion] = useState(null);
  const [mostrarExito, setMostrarExito] = useState(false);

  // Actualizar cuando cambien los props
  useEffect(() => {
    setContenido(contenidoInicial);
  }, [contenidoInicial]);

  useEffect(() => {
    setQuizzes(quizzesInicial);
  }, [quizzesInicial]);

  // Guardar cambios
  const guardarCambios = () => {
    onGuardarContenido(contenido);
    onGuardarQuizzes(quizzes);
    
    setMostrarExito(true);
    setTimeout(() => setMostrarExito(false), 3000);
  };

  // Descargar JSON
  const descargarJSON = (tipo) => {
    const datos = tipo === 'contenido' ? contenido : quizzes;
    const nombreArchivo = tipo === 'contenido' ? 'contenidoCerebro.json' : 'quizzes.json';
    
    const dataStr = JSON.stringify(datos, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = nombreArchivo;
    link.click();
  };

  // Editar contenido
  const editarContenido = (seccion, id) => {
    const item = contenido[seccion].find(i => i.id === id);
    setItemEditando({ ...item, seccion });
    setModoEdicion('contenido');
  };

  // Editar quiz
  const editarQuiz = (seccion, id) => {
    const item = quizzes[seccion].find(q => q.id === id);
    setItemEditando({ ...item, seccion });
    setModoEdicion('quiz');
  };

  // Guardar edición de contenido
  const guardarEdicionContenido = () => {
    const nuevaSeccion = [...contenido[itemEditando.seccion]];
    const index = nuevaSeccion.findIndex(i => i.id === itemEditando.id);
    nuevaSeccion[index] = { ...itemEditando };
    delete nuevaSeccion[index].seccion; // Remover la propiedad temporal
    
    setContenido({
      ...contenido,
      [itemEditando.seccion]: nuevaSeccion
    });
    
    setItemEditando(null);
    setModoEdicion(null);
  };

  // Guardar edición de quiz
  const guardarEdicionQuiz = () => {
    const nuevoQuiz = [...quizzes[itemEditando.seccion]];
    const index = nuevoQuiz.findIndex(q => q.id === itemEditando.id);
    nuevoQuiz[index] = { ...itemEditando };
    delete nuevoQuiz[index].seccion; // Remover la propiedad temporal
    
    setQuizzes({
      ...quizzes,
      [itemEditando.seccion]: nuevoQuiz
    });
    
    setItemEditando(null);
    setModoEdicion(null);
  };

  // Agregar función
  const agregarFuncion = () => {
    setItemEditando({
      ...itemEditando,
      funciones: [...(itemEditando.funciones || []), '']
    });
  };

  // Eliminar función
  const eliminarFuncion = (index) => {
    const nuevasFunciones = itemEditando.funciones.filter((_, i) => i !== index);
    setItemEditando({
      ...itemEditando,
      funciones: nuevasFunciones
    });
  };

  // Actualizar función
  const actualizarFuncion = (index, valor) => {
    const nuevasFunciones = [...itemEditando.funciones];
    nuevasFunciones[index] = valor;
    setItemEditando({
      ...itemEditando,
      funciones: nuevasFunciones
    });
  };

  // Actualizar opción de quiz
  const actualizarOpcion = (index, valor) => {
    const nuevasOpciones = [...itemEditando.opciones];
    nuevasOpciones[index] = valor;
    setItemEditando({
      ...itemEditando,
      opciones: nuevasOpciones
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-800 mb-2">
                ✏️ Editor de Contenido
              </h1>
              <p className="text-gray-600">Modifica el contenido educativo y los quizzes</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={guardarCambios}
                className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition shadow-lg"
              >
                💾 Guardar Cambios
              </button>
            </div>
          </div>
          
          {mostrarExito && (
            <div className="mt-4 p-4 bg-green-100 border-l-4 border-green-500 text-green-700 rounded">
              ✅ ¡Cambios guardados exitosamente! Recarga las páginas para ver los cambios.
            </div>
          )}
        </div>

        {/* Tabs de secciones */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
          <div className="flex gap-2 overflow-x-auto">
            {['lobulos', 'sistemaLimbico', 'sistemaNervioso'].map(seccion => (
              <button
                key={seccion}
                onClick={() => setSeccionActual(seccion)}
                className={`px-6 py-3 rounded-lg font-semibold transition whitespace-nowrap ${
                  seccionActual === seccion
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {seccion === 'lobulos' ? '📚 Lóbulos' :
                 seccion === 'sistemaLimbico' ? '❤️ Sistema Límbico' :
                 '⚡ Sistema Nervioso'}
              </button>
            ))}
          </div>
        </div>

        {/* Contenido de la sección */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Columna izquierda: Contenido */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                📝 Contenido Educativo
              </h2>
              <button
                onClick={() => descargarJSON('contenido')}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition"
              >
                ⬇️ Descargar JSON
              </button>
            </div>
            
            <div className="space-y-4 max-h-[600px] overflow-y-auto">
              {contenido[seccionActual]?.map(item => (
                <div
                  key={item.id}
                  className="border-2 border-gray-200 rounded-lg p-4 hover:border-purple-300 transition"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-800 mb-2">
                        {item.nombre}
                      </h3>
                      <p className="text-sm text-gray-600 mb-3">
                        {item.descripcion}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {item.funciones?.slice(0, 2).map((func, i) => (
                          <span key={i} className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">
                            {func.substring(0, 30)}...
                          </span>
                        ))}
                      </div>
                    </div>
                    <button
                      onClick={() => editarContenido(seccionActual, item.id)}
                      className="ml-4 px-4 py-2 bg-purple-600 text-white rounded-lg text-sm hover:bg-purple-700 transition"
                    >
                      ✏️ Editar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Columna derecha: Quizzes */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                ❓ Quizzes
              </h2>
              <button
                onClick={() => descargarJSON('quiz')}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition"
              >
                ⬇️ Descargar JSON
              </button>
            </div>
            
            <div className="space-y-4 max-h-[600px] overflow-y-auto">
              {quizzes[seccionActual]?.map(quiz => (
                <div
                  key={quiz.id}
                  className="border-2 border-gray-200 rounded-lg p-4 hover:border-purple-300 transition"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-800 mb-2">
                        {quiz.pregunta}
                      </p>
                      <div className="text-xs text-gray-600 space-y-1">
                        {quiz.opciones.map((opc, i) => (
                          <div key={i} className={i === quiz.respuestaCorrecta ? 'text-green-600 font-semibold' : ''}>
                            {String.fromCharCode(65 + i)}) {opc}
                          </div>
                        ))}
                      </div>
                    </div>
                    <button
                      onClick={() => editarQuiz(seccionActual, quiz.id)}
                      className="ml-4 px-4 py-2 bg-purple-600 text-white rounded-lg text-sm hover:bg-purple-700 transition"
                    >
                      ✏️ Editar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal de edición - CONTENIDO */}
        {modoEdicion === 'contenido' && itemEditando && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                ✏️ Editar: {itemEditando.nombre}
              </h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Nombre
                  </label>
                  <input
                    type="text"
                    value={itemEditando.nombre}
                    onChange={(e) => setItemEditando({...itemEditando, nombre: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Descripción
                  </label>
                  <textarea
                    value={itemEditando.descripcion}
                    onChange={(e) => setItemEditando({...itemEditando, descripcion: e.target.value})}
                    rows="3"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none"
                  />
                </div>

                {itemEditando.funciones && (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="block text-sm font-semibold text-gray-700">
                        Funciones
                      </label>
                      <button
                        onClick={agregarFuncion}
                        className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700 transition"
                      >
                        ➕ Agregar
                      </button>
                    </div>
                    <div className="space-y-3">
                      {itemEditando.funciones.map((func, index) => (
                        <div key={index} className="flex gap-2">
                          <input
                            type="text"
                            value={func}
                            onChange={(e) => actualizarFuncion(index, e.target.value)}
                            className="flex-1 px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none"
                          />
                          <button
                            onClick={() => eliminarFuncion(index)}
                            className="px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                          >
                            🗑️
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {itemEditando.color && (
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Color (Hex)
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={itemEditando.color}
                        onChange={(e) => setItemEditando({...itemEditando, color: e.target.value})}
                        className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none"
                      />
                      <div
                        className="w-16 h-12 rounded-lg border-2 border-gray-300"
                        style={{ backgroundColor: itemEditando.color }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex gap-3 mt-8">
                <button
                  onClick={() => {
                    setItemEditando(null);
                    setModoEdicion(null);
                  }}
                  className="flex-1 px-6 py-3 bg-gray-500 text-white rounded-lg font-semibold hover:bg-gray-600 transition"
                >
                  Cancelar
                </button>
                <button
                  onClick={guardarEdicionContenido}
                  className="flex-1 px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition"
                >
                  💾 Guardar
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal de edición - QUIZ */}
        {modoEdicion === 'quiz' && itemEditando && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                ❓ Editar Pregunta #{itemEditando.id}
              </h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Pregunta
                  </label>
                  <textarea
                    value={itemEditando.pregunta}
                    onChange={(e) => setItemEditando({...itemEditando, pregunta: e.target.value})}
                    rows="3"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Opciones de Respuesta
                  </label>
                  <div className="space-y-3">
                    {itemEditando.opciones.map((opcion, index) => (
                      <div key={index} className="flex gap-2 items-center">
                        <span className="font-bold text-gray-600 w-8">
                          {String.fromCharCode(65 + index)})
                        </span>
                        <input
                          type="text"
                          value={opcion}
                          onChange={(e) => actualizarOpcion(index, e.target.value)}
                          className="flex-1 px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none"
                        />
                        <input
                          type="radio"
                          name="respuesta-correcta"
                          checked={itemEditando.respuestaCorrecta === index}
                          onChange={() => setItemEditando({...itemEditando, respuestaCorrecta: index})}
                          className="w-5 h-5"
                        />
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    ✅ Selecciona el radio button de la respuesta correcta
                  </p>
                </div>
              </div>

              <div className="flex gap-3 mt-8">
                <button
                  onClick={() => {
                    setItemEditando(null);
                    setModoEdicion(null);
                  }}
                  className="flex-1 px-6 py-3 bg-gray-500 text-white rounded-lg font-semibold hover:bg-gray-600 transition"
                >
                  Cancelar
                </button>
                <button
                  onClick={guardarEdicionQuiz}
                  className="flex-1 px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition"
                >
                  💾 Guardar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default EditorProfesor;