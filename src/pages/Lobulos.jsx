import { useState } from 'react';

function Lobulos({ contenidoData, quizzesData }) {
  const [lobuloSeleccionado, setLobuloSeleccionado] = useState(null);
  const [mostrarQuiz, setMostrarQuiz] = useState(false);
  const [quizActual, setQuizActual] = useState(0);
  const [respuestas, setRespuestas] = useState([]);
  const [quizTerminado, setQuizTerminado] = useState(false);

  const lobulos = contenidoData.lobulos;
  const preguntasQuiz = quizzesData.lobulos;

  const handleSeleccionarLobulo = (lobulo) => {
    setLobuloSeleccionado(lobulo);
    setMostrarQuiz(false);
    setQuizTerminado(false);
  };

  const handleIniciarQuiz = () => {
    setMostrarQuiz(true);
    setQuizActual(0);
    setRespuestas([]);
    setQuizTerminado(false);
  };

  const handleResponderQuiz = (indiceRespuesta) => {
    const nuevasRespuestas = [...respuestas, indiceRespuesta];
    setRespuestas(nuevasRespuestas);

    if (quizActual < preguntasQuiz.length - 1) {
      setQuizActual(quizActual + 1);
    } else {
      setQuizTerminado(true);
    }
  };

  const calcularPuntaje = () => {
    let correctas = 0;
    respuestas.forEach((respuesta, index) => {
      if (respuesta === preguntasQuiz[index].respuestaCorrecta) {
        correctas++;
      }
    });
    return { correctas, total: preguntasQuiz.length };
  };

  // Vista del Quiz
  if (mostrarQuiz && !quizTerminado) {
    const pregunta = preguntasQuiz[quizActual];
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-8">
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="mb-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-semibold text-gray-500">
                  Pregunta {quizActual + 1} de {preguntasQuiz.length}
                </span>
                <span className="text-sm font-semibold text-purple-600">
                  📝 Quiz de Lóbulos
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-purple-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((quizActual + 1) / preguntasQuiz.length) * 100}%` }}
                ></div>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-8">
              {pregunta.pregunta}
            </h2>

            <div className="space-y-3">
              {pregunta.opciones.map((opcion, index) => (
                <button
                  key={index}
                  onClick={() => handleResponderQuiz(index)}
                  className="w-full text-left p-4 border-2 border-gray-200 rounded-xl hover:border-purple-500 hover:bg-purple-50 transition-all duration-200 font-medium"
                >
                  <span className="inline-block w-8 h-8 bg-purple-100 text-purple-600 rounded-full text-center leading-8 mr-3 font-bold">
                    {String.fromCharCode(65 + index)}
                  </span>
                  {opcion}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Resultados del Quiz
  if (quizTerminado) {
    const { correctas, total } = calcularPuntaje();
    const porcentaje = (correctas / total) * 100;

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-8">
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <div className="text-6xl mb-6">
              {porcentaje >= 80 ? '🎉' : porcentaje >= 60 ? '😊' : '📚'}
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              ¡Quiz Completado!
            </h2>
            <div className="text-6xl font-bold text-purple-600 mb-4">
              {correctas}/{total}
            </div>
            <p className="text-xl text-gray-600 mb-8">
              {porcentaje >= 80
                ? '¡Excelente trabajo! Dominas el tema.'
                : porcentaje >= 60
                ? '¡Bien hecho! Sigue practicando.'
                : 'Repasa el contenido y vuelve a intentarlo.'}
            </p>

            <div className="space-y-3 mb-8">
              {preguntasQuiz.map((pregunta, index) => {
                const esCorrecta = respuestas[index] === pregunta.respuestaCorrecta;
                return (
                  <div
                    key={index}
                    className={`p-4 rounded-lg ${
                      esCorrecta ? 'bg-green-50 border-2 border-green-500' : 'bg-red-50 border-2 border-red-500'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Pregunta {index + 1}</span>
                      <span className="text-2xl">{esCorrecta ? '✅' : '❌'}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => {
                  setMostrarQuiz(false);
                  setQuizTerminado(false);
                  setLobuloSeleccionado(null);
                }}
                className="flex-1 py-3 bg-gray-500 text-white rounded-lg font-semibold hover:bg-gray-600 transition"
              >
                Volver al Contenido
              </button>
              <button
                onClick={handleIniciarQuiz}
                className="flex-1 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition"
              >
                Reintentar Quiz
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Vista de Contenido
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            📚 Lóbulos Cerebrales
          </h1>
          <p className="text-xl text-gray-600">
            Descubre las 4 regiones principales del cerebro y sus funciones
          </p>
        </div>

        {!lobuloSeleccionado ? (
          <div className="grid md:grid-cols-2 gap-6">
            {lobulos.map(lobulo => (
              <div
                key={lobulo.id}
                onClick={() => handleSeleccionarLobulo(lobulo)}
                className="bg-white rounded-2xl shadow-xl p-8 cursor-pointer hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                style={{ borderTop: `4px solid ${lobulo.color}` }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold text-gray-800">
                    {lobulo.nombre}
                  </h3>
                  <div
                    className="w-12 h-12 rounded-full"
                    style={{ backgroundColor: lobulo.color }}
                  ></div>
                </div>
                <p className="text-gray-600 mb-4">{lobulo.descripcion}</p>
                <button
                  className="w-full py-3 text-white rounded-lg font-semibold hover:opacity-90 transition"
                  style={{ backgroundColor: lobulo.color }}
                >
                  Ver Detalles →
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div
              className="h-4"
              style={{ backgroundColor: lobuloSeleccionado.color }}
            ></div>
            <div className="p-8">
              <button
                onClick={() => setLobuloSeleccionado(null)}
                className="mb-6 text-gray-600 hover:text-gray-800 flex items-center"
              >
                ← Volver a todos los lóbulos
              </button>

              <div className="flex items-center justify-between mb-6">
                <h2 className="text-4xl font-bold text-gray-800">
                  {lobuloSeleccionado.nombre}
                </h2>
                <div
                  className="w-16 h-16 rounded-full"
                  style={{ backgroundColor: lobuloSeleccionado.color }}
                ></div>
              </div>

              <p className="text-xl text-gray-600 mb-8">
                {lobuloSeleccionado.descripcion}
              </p>

              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                🧩 Funciones Principales:
              </h3>
              <ul className="space-y-3 mb-8">
                {lobuloSeleccionado.funciones.map((funcion, index) => (
                  <li
                    key={index}
                    className="flex items-start p-4 bg-gray-50 rounded-lg"
                  >
                    <span
                      className="inline-block w-8 h-8 rounded-full text-white text-center leading-8 mr-3 flex-shrink-0"
                      style={{ backgroundColor: lobuloSeleccionado.color }}
                    >
                      {index + 1}
                    </span>
                    <span className="text-gray-700 pt-1">{funcion}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={handleIniciarQuiz}
                className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-bold text-lg hover:from-purple-700 hover:to-blue-700 transition shadow-lg"
              >
                📝 Hacer Quiz sobre Lóbulos
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Lobulos;