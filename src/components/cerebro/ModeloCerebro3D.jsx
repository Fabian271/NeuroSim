import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Html } from '@react-three/drei';
import * as THREE from 'three';

// Componente para cada parte del cerebro
function ParteCerebro({ position, args, color, nombre, info, onClick, seleccionado }) {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame(() => {
    if (meshRef.current) {
      if (seleccionado) {
        meshRef.current.scale.lerp(new THREE.Vector3(1.2, 1.2, 1.2), 0.1);
      } else if (hovered) {
        meshRef.current.scale.lerp(new THREE.Vector3(1.1, 1.1, 1.1), 0.1);
      } else {
        meshRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1);
      }
    }
  });

  return (
    <mesh
      ref={meshRef}
      position={position}
      onClick={onClick}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <boxGeometry args={args} />
      <meshStandardMaterial
        color={seleccionado ? '#FFD700' : hovered ? '#FF69B4' : color}
        emissive={seleccionado ? '#FFD700' : hovered ? '#FF1493' : color}
        emissiveIntensity={seleccionado ? 0.5 : hovered ? 0.3 : 0.1}
      />
      {hovered && (
        <Html distanceFactor={10}>
          <div className="bg-white px-3 py-2 rounded-lg shadow-lg text-sm font-semibold whitespace-nowrap">
            {nombre}
          </div>
        </Html>
      )}
    </mesh>
  );
}

// Cerebro completo
function Cerebro({ onSeleccionarParte, parteSeleccionada }) {
  const grupoRef = useRef();

  useFrame(() => {
    if (grupoRef.current && !parteSeleccionada) {
      grupoRef.current.rotation.y += 0.002;
    }
  });

  const partes = [
    // Lóbulo Frontal
    {
      nombre: 'Lóbulo Frontal',
      position: [0, 1, 1.5],
      args: [2.5, 1.5, 1],
      color: '#FF6B6B',
      info: 'Responsable de la planificación, toma de decisiones y personalidad.'
    },
    // Lóbulo Parietal
    {
      nombre: 'Lóbulo Parietal',
      position: [0, 1.5, 0],
      args: [2.5, 1, 1.5],
      color: '#4ECDC4',
      info: 'Procesa información sensorial y percepción espacial.'
    },
    // Lóbulo Temporal (izquierdo)
    {
      nombre: 'Lóbulo Temporal Izq.',
      position: [-1.5, 0, 0],
      args: [0.8, 1.5, 2],
      color: '#45B7D1',
      info: 'Procesamiento auditivo y comprensión del lenguaje.'
    },
    // Lóbulo Temporal (derecho)
    {
      nombre: 'Lóbulo Temporal Der.',
      position: [1.5, 0, 0],
      args: [0.8, 1.5, 2],
      color: '#45B7D1',
      info: 'Procesamiento auditivo y memoria.'
    },
    // Lóbulo Occipital
    {
      nombre: 'Lóbulo Occipital',
      position: [0, 0.8, -1.5],
      args: [2, 1.2, 0.8],
      color: '#96CEB4',
      info: 'Centro de procesamiento visual.'
    },
    // Cerebelo
    {
      nombre: 'Cerebelo',
      position: [0, -0.8, -1],
      args: [1.8, 1, 1.2],
      color: '#FFEAA7',
      info: 'Coordina movimiento y equilibrio.'
    },
    // Tronco encefálico
    {
      nombre: 'Tronco Encefálico',
      position: [0, -1.5, 0],
      args: [0.6, 1, 0.6],
      color: '#DFE6E9',
      info: 'Controla funciones vitales como respiración y ritmo cardíaco.'
    },
    // Hipocampo (representación simplificada)
    {
      nombre: 'Hipocampo',
      position: [-0.8, -0.3, 0.5],
      args: [0.3, 0.8, 0.5],
      color: '#FD79A8',
      info: 'Esencial para formación de memoria.'
    },
    {
      nombre: 'Hipocampo',
      position: [0.8, -0.3, 0.5],
      args: [0.3, 0.8, 0.5],
      color: '#FD79A8',
      info: 'Esencial para formación de memoria.'
    },
    // Amígdala
    {
      nombre: 'Amígdala',
      position: [-0.9, -0.5, 1],
      args: [0.25, 0.3, 0.25],
      color: '#FF6348',
      info: 'Centro de procesamiento emocional.'
    },
    {
      nombre: 'Amígdala',
      position: [0.9, -0.5, 1],
      args: [0.25, 0.3, 0.25],
      color: '#FF6348',
      info: 'Centro de procesamiento emocional.'
    },
  ];

  return (
    <group ref={grupoRef}>
      {partes.map((parte, index) => (
        <ParteCerebro
          key={index}
          {...parte}
          onClick={() => onSeleccionarParte(parte)}
          seleccionado={parteSeleccionada?.nombre === parte.nombre}
        />
      ))}
      
      {/* Luz ambiente */}
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} />
      <directionalLight position={[-5, -5, -5]} intensity={0.3} />
    </group>
  );
}

// Componente principal
function ModeloCerebro3D() {
  const [parteSeleccionada, setParteSeleccionada] = useState(null);
  const [rotacionAutomatica, setRotacionAutomatica] = useState(true);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-4">
            🧠 Modelo 3D del Cerebro
          </h1>
          <p className="text-xl text-purple-200">
            Explora las diferentes partes del cerebro en 3D
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Visor 3D */}
          <div className="lg:col-span-2">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl overflow-hidden border border-white/20">
              <div className="aspect-video relative">
                <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
                  <color attach="background" args={['#1a1a2e']} />
                  <Cerebro
                    onSeleccionarParte={setParteSeleccionada}
                    parteSeleccionada={parteSeleccionada}
                  />
                  <OrbitControls
                    enablePan={false}
                    minDistance={5}
                    maxDistance={15}
                    autoRotate={rotacionAutomatica}
                    autoRotateSpeed={0.5}
                  />
                </Canvas>
                
                {/* Controles overlay */}
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
                  <button
                    onClick={() => setRotacionAutomatica(!rotacionAutomatica)}
                    className="px-4 py-2 bg-white/90 backdrop-blur rounded-lg font-semibold text-gray-800 hover:bg-white transition shadow-lg"
                  >
                    {rotacionAutomatica ? '⏸️ Pausar' : '▶️ Rotar'}
                  </button>
                  
                  {parteSeleccionada && (
                    <button
                      onClick={() => setParteSeleccionada(null)}
                      className="px-4 py-2 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition shadow-lg"
                    >
                      ✕ Cerrar Info
                    </button>
                  )}
                </div>
              </div>

              {/* Instrucciones */}
              <div className="p-4 bg-white/5 border-t border-white/10">
                <div className="flex items-center justify-center space-x-6 text-sm text-purple-200">
                  <span>🖱️ Click para seleccionar</span>
                  <span>🔄 Arrastra para rotar</span>
                  <span>🔍 Scroll para zoom</span>
                </div>
              </div>
            </div>
          </div>

          {/* Panel de información */}
          <div className="lg:col-span-1">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-6 border border-white/20 sticky top-8">
              {parteSeleccionada ? (
                <div className="text-white">
                  <div className="text-5xl mb-4 text-center">🧠</div>
                  <h3 className="text-2xl font-bold mb-4 text-center">
                    {parteSeleccionada.nombre}
                  </h3>
                  <div
                    className="w-full h-3 rounded-full mb-6"
                    style={{ backgroundColor: parteSeleccionada.color }}
                  ></div>
                  <p className="text-purple-100 text-lg leading-relaxed mb-6">
                    {parteSeleccionada.info}
                  </p>
                  
                  <div className="space-y-3">
                    <div className="bg-white/10 rounded-lg p-4">
                      <h4 className="font-semibold mb-2">💡 Dato Interesante</h4>
                      <p className="text-sm text-purple-200">
                        Haz click en diferentes partes del cerebro para aprender más sobre cada región.
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-white text-center">
                  <div className="text-6xl mb-4">👆</div>
                  <h3 className="text-2xl font-bold mb-4">
                    Explora el Cerebro
                  </h3>
                  <p className="text-purple-200 mb-6">
                    Haz click en cualquier parte del modelo 3D para ver información detallada sobre esa región del cerebro.
                  </p>
                  
                  <div className="space-y-2 text-left">
                    <div className="bg-white/10 rounded-lg p-3 flex items-center">
                      <div className="w-4 h-4 rounded-full bg-red-400 mr-3"></div>
                      <span className="text-sm">Lóbulos Cerebrales</span>
                    </div>
                    <div className="bg-white/10 rounded-lg p-3 flex items-center">
                      <div className="w-4 h-4 rounded-full bg-yellow-400 mr-3"></div>
                      <span className="text-sm">Cerebelo</span>
                    </div>
                    <div className="bg-white/10 rounded-lg p-3 flex items-center">
                      <div className="w-4 h-4 rounded-full bg-pink-400 mr-3"></div>
                      <span className="text-sm">Sistema Límbico</span>
                    </div>
                    <div className="bg-white/10 rounded-lg p-3 flex items-center">
                      <div className="w-4 h-4 rounded-full bg-gray-400 mr-3"></div>
                      <span className="text-sm">Tronco Encefálico</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Leyenda inferior */}
        <div className="mt-8 bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-6 border border-white/20">
          <h3 className="text-2xl font-bold text-white mb-4 text-center">
            🎨 Código de Colores
          </h3>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="bg-white/10 rounded-lg p-4 text-center">
              <div className="w-full h-3 bg-red-400 rounded-full mb-2"></div>
              <p className="text-white font-semibold">Lóbulo Frontal</p>
            </div>
            <div className="bg-white/10 rounded-lg p-4 text-center">
              <div className="w-full h-3 bg-teal-400 rounded-full mb-2"></div>
              <p className="text-white font-semibold">Lóbulo Parietal</p>
            </div>
            <div className="bg-white/10 rounded-lg p-4 text-center">
              <div className="w-full h-3 bg-blue-400 rounded-full mb-2"></div>
              <p className="text-white font-semibold">Lóbulo Temporal</p>
            </div>
            <div className="bg-white/10 rounded-lg p-4 text-center">
              <div className="w-full h-3 bg-green-400 rounded-full mb-2"></div>
              <p className="text-white font-semibold">Lóbulo Occipital</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ModeloCerebro3D;