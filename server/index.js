const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173", // URL padrão do Vite
    methods: ["GET", "POST"]
  }
});


// Novas variáveis de estado
let currentQuestion = {
  text: "Qual o framework JS mais usado em 2026?",
  options: ["React", "Angular", "Vue", "Svelte"],
  answer: 0, // Índice da resposta correta
  timer: 15
};

// Loop do Jogo
setInterval(() => {
  if (currentQuestion.timer > 0) {
    currentQuestion.timer--;
  } else {
    // Quando o tempo acaba, avisamos quem acertou
    io.emit('roundEnd', currentQuestion.answer);
    currentQuestion.timer = 15; // Reinicia o tempo
  }
  io.emit('tick', currentQuestion);
}, 1000);

io.on('connection', (socket) => {
  console.log(`Usuário conectado: ${socket.id}`);

  // Cria um novo jogador em uma posição aleatória no auditório
  players[socket.id] = {
    id: socket.id,
    position: [Math.random() * 5 - 2.5, 0, Math.random() * 5 - 2.5],
    color: "#" + Math.floor(Math.random()*16777215).toString(16)
  };

  // Envia a lista de jogadores para quem acabou de entrar
  io.emit('updatePlayers', players);

  // Lógica de movimentação
  socket.on('move', (newPos) => {
    if (players[socket.id]) {
      players[socket.id].position = newPos;
      io.emit('updatePlayers', players); // Avisa todo mundo onde você está
    }
  });

  socket.on('disconnect', () => {
    console.log(`Usuário saiu: ${socket.id}`);
    delete players[socket.id];
    io.emit('updatePlayers', players);
  });
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});