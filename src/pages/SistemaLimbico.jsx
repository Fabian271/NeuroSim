import { useState } from 'react';
import contenidoData from '../data/contenidoCerebro.json';
import quizzesData from '../data/quizzes.json';

function SistemaLimbico() {
  const [estructuraSeleccionada, setEstructuraSeleccionada] = useState(null);
  const [mostrarQuiz, setMostrarQuiz] = useState(false);
  const [quizActual, setQuizActual] = useState(0);
  const [respuestas, setRespuestas] = useState([]);
  const [quizTerminado, setQuizTerminado] = useState(false);

  const estructuras = contenidoData.sistemaLimbico;
  const preguntasQuiz = quizzesData.sistemaLimbico;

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
      <div className="min-h-screen bg-gradient-to-br from-pink-50 to-red-50 py-8">
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="mb-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-semibold text-gray-500">
                  Pregunta {quizActual + 1} de {preguntasQuiz.length}
                </span>
                <span className="text-sm font-semibold text-pink-600">
                  ❤️ Quiz Sistema Límbico
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-pink-600 h-2 rounded-full transition-all duration-300"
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
                  className="w-full text-left p-4 border-2 border-gray-200 rounded-xl hover:border-pink-500 hover:bg-pink-50 transition-all duration-200 font-medium"
                >
                  <span className="inline-block w-8 h-8 bg-pink-100 text-pink-600 rounded-full text-center leading-8 mr-3 font-bold">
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
      <div className="min-h-screen bg-gradient-to-br from-pink-50 to-red-50 py-8">
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <div className="text-6xl mb-6">
              {porcentaje >= 80 ? '🎉' : porcentaje >= 60 ? '😊' : '📚'}
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              ¡Quiz Completado!
            </h2>
            <div className="text-6xl font-bold text-pink-600 mb-4">
              {correctas}/{total}
            </div>
            <p className="text-xl text-gray-600 mb-8">
              {porcentaje >= 80
                ? '¡Excelente! Comprendes muy bien el sistema límbico.'
                : porcentaje >= 60
                ? '¡Bien hecho! Sigue estudiando.'
                : 'Repasa el contenido y vuelve a intentarlo.'}
            </p>

            <div className="flex gap-4">
              <button
                onClick={() => {
                  setMostrarQuiz(false);
                  setQuizTerminado(false);
                  setEstructuraSeleccionada(null);
                }}
                className="flex-1 py-3 bg-gray-500 text-white rounded-lg font-semibold hover:bg-gray-600 transition"
              >
                Volver al Contenido
              </button>
              <button
                onClick={handleIniciarQuiz}
                className="flex-1 py-3 bg-pink-600 text-white rounded-lg font-semibold hover:bg-pink-700 transition"
              >
                Reintentar Quiz
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-red-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            ❤️ Sistema Límbico
          </h1>
          <p className="text-xl text-gray-600">
            El centro emocional del cerebro
          </p>
        </div>

        {!estructuraSeleccionada ? (
          <>
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {estructuras.map((estructura, index) => (
                <div
                  key={estructura.id}
                  onClick={() => setEstructuraSeleccionada(estructura)}
                  className="bg-white rounded-2xl shadow-xl p-8 cursor-pointer hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold text-gray-800">
                      {estructura.nombre}
                    </h3>
                    <div className="text-4xl">
                      {index === 0 ? '🔴' : index === 1 ? '🧠' : index === 2 ? '💫' : '🌡️'}
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">{estructura.descripcion}</p>
                  <button className="w-full py-3 bg-gradient-to-r from-pink-500 to-red-500 text-white rounded-lg font-semibold hover:from-pink-600 hover:to-red-600 transition">
                    Ver Detalles →
                  </button>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
                💡 ¿Qué es el Sistema Límbico?
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                El sistema límbico es un conjunto de estructuras cerebrales que trabajan juntas para procesar
                emociones, formar recuerdos y regular comportamientos básicos. A menudo se le llama el "cerebro
                emocional" porque juega un papel crucial en cómo experimentamos y expresamos nuestras emociones.
              </p>
              <button
                onClick={handleIniciarQuiz}
                className="w-full py-4 bg-gradient-to-r from-pink-600 to-red-600 text-white rounded-xl font-bold text-lg hover:from-pink-700 hover:to-red-700 transition shadow-lg"
              >
                📝 Hacer Quiz sobre Sistema Límbico
              </button>
            </div>
          </>
        ) : (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <button
              onClick={() => setEstructuraSeleccionada(null)}
              className="mb-6 text-gray-600 hover:text-gray-800 flex items-center"
            >
              ← Volver a todas las estructuras
            </button>

            <div className="flex items-center justify-between mb-6">
              <h2 className="text-4xl font-bold text-gray-800">
                {estructuraSeleccionada.nombre}
              </h2>
              <div className="text-6xl">
                {estructuraSeleccionada.id === 'amigdala' ? '🔴' :
                 estructuraSeleccionada.id === 'hipocampo' ? '🧠' :
                 estructuraSeleccionada.id === 'talamo' ? '💫' : '🌡️'}
              </div>
            </div>

            <p className="text-xl text-gray-600 mb-8">
              {estructuraSeleccionada.descripcion}
            </p>

            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              🧩 Funciones Principales:
            </h3>
            <ul className="space-y-3">
              {estructuraSeleccionada.funciones.map((funcion, index) => (
                <li
                  key={index}
                  className="flex items-start p-4 bg-pink-50 rounded-lg"
                >
                  <span className="inline-block w-8 h-8 bg-pink-500 text-white rounded-full text-center leading-8 mr-3 flex-shrink-0">
                    {index + 1}
                  </span>
                  <span className="text-gray-700 pt-1">{funcion}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default SistemaLimbico;