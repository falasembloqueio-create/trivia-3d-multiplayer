# 🎮 Trivia 3D Multiplayer

Um jogo de perguntas e respostas em tempo real construído com tecnologias modernas de web e renderização 3D. O projeto utiliza um sistema de comunicação bidirecional para sincronizar jogadores e o estado do jogo globalmente.

## 🚀 Tecnologias
- **Frontend:** React, Three.js (React Three Fiber), @react-three/drei.
- **Backend:** Node.js, Socket.io, Express.
- **Real-time:** WebSockets para sincronização de posição e timers.

## 🛠️ Funcionalidades
- **Ambiente 3D:** Renderização de avatares e cenário usando Three.js.
- **Multiplayer:** Sincronização de movimentos entre múltiplos clientes.
- **Game Loop:** Servidor gerencia perguntas, cronômetro e validação de respostas.
- **UI Responsiva:** Interface sobreposta ao Canvas 3D.

## 📦 Como instalar
1. Clone o repositório.
2. No diretório `/server`, rode `npm install` e `npm run dev`.
3. No diretório `/client`, rode `npm install` e `npm run dev`.
