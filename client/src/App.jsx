import React, { useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars, Plane, Box, Text } from '@react-three/drei';
import { io } from 'socket.io-client';

const socket = io('http://localhost:3000');

function Player({ position, color, isLocal }) {
  return (
    <Box position={position} args={[1, 1, 1]}>
      <meshStandardMaterial color={isLocal ? "yellow" : color} />
      {isLocal && <Text position={[0, 1.5, 0]} fontSize={0.5} color="white">Você</Text>}
    </Box>
  );
}

export default function App() {
  const [players, setPlayers] = useState({});
  const [myId, setMyId] = useState(null);
  const [gameState, setGameState] = useState({ text: 'Aguardando...', options: [], timer: 0 });

  useEffect(() => {
    socket.on('connect', () => {
      setMyId(socket.id);
    });

    socket.on('tick', (data) => {
      setGameState(data);
    });

    socket.on('roundEnd', (correctIndex) => {
      // Usando console.log em vez de alert para não travar o render 3D
      console.log("Rodada encerrada! Resposta correta: " + correctIndex);
    });

    socket.on('updatePlayers', (serverPlayers) => {
      setPlayers(serverPlayers);
    });

    const handleKeyDown = (e) => {
      if (!myId || !players[myId]) return;
      let [x, y, z] = players[myId].position;
      const speed = 0.5;
      if (e.key === 'ArrowUp') z -= speed;
      if (e.key === 'ArrowDown') z += speed;
      if (e.key === 'ArrowLeft') x -= speed;
      if (e.key === 'ArrowRight') x += speed;
      socket.emit('move', [x, y, z]);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      socket.off('tick');
      socket.off('roundEnd');
      socket.off('updatePlayers');
    };
  }, [myId, players]);

  return (
    <div style={{ width: '100vw', height: '100vh', background: '#111', overflow: 'hidden' }}>
      {/* Interface de Texto (UI) */}
      <div style={{ position: 'absolute', top: 20, left: 20, color: 'white', zIndex: 10, fontFamily: 'sans-serif' }}>
        <h1>Trivia 3D Multiplayer</h1>
        <p>Jogadores online: {Object.keys(players).length}</p>
      </div>

      <div style={{ position: 'absolute', top: '10%', width: '100%', textAlign: 'center', color: 'white', zIndex: 10, pointerEvents: 'none', fontFamily: 'sans-serif' }}>
        <h2 style={{ fontSize: '2rem', textShadow: '2px 2px 4px black' }}>{gameState.text}</h2>
        <h3 style={{ fontSize: '3.5rem', margin: '10px 0' }}>{gameState.timer}s</h3>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
          {gameState.options.map((opt, i) => (
            <div key={i} style={{ background: 'rgba(0,0,0,0.8)', padding: '15px 25px', border: '2px solid white', borderRadius: '8px' }}>
              <strong>{String.fromCharCode(65 + i)}:</strong> {opt}
            </div>
          ))}
        </div>
      </div>

      {/* Cenário 3D */}
      <Canvas camera={{ position: [0, 12, 18], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        
        <Plane rotation={[-Math.PI / 2, 0, 0]} args={[30, 30]}>
          <meshStandardMaterial color="#151515" />
        </Plane>

        {Object.values(players).map((p) => (
          <Player key={p.id} position={p.position} color={p.color} isLocal={p.id === myId} />
        ))}

        <OrbitControls />
      </Canvas>
    </div>
  );
}