const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server, { maxHttpBufferSize: 1e4 });

app.use(express.static("public"));

const waiting = [];
const partnerOf = new Map();

function removeFromQueue(id) {
  const i = waiting.indexOf(id);
  if (i !== -1) waiting.splice(i, 1);
}

function disconnectPair(id, notify = true) {
  removeFromQueue(id);
  const partnerId = partnerOf.get(id);
  partnerOf.delete(id);
  if (partnerId) {
    partnerOf.delete(partnerId);
    const partner = io.sockets.sockets.get(partnerId);
    if (partner && notify) partner.emit("peer-left");
  }
}

function findPartner(socket) {
  removeFromQueue(socket.id);
  disconnectPair(socket.id, true);

  let candidateId;
  while (waiting.length && !candidateId) {
    const nextId = waiting.shift();
    const candidate = io.sockets.sockets.get(nextId);
    if (candidate && candidate.connected && nextId !== socket.id && !partnerOf.has(nextId)) {
      candidateId = nextId;
    }
  }

  if (!candidateId) {
    waiting.push(socket.id);
    socket.emit("waiting");
    return;
  }

  partnerOf.set(socket.id, candidateId);
  partnerOf.set(candidateId, socket.id);
  socket.emit("matched");
  io.to(candidateId).emit("matched");
}

io.on("connection", (socket) => {
  socket.on("start-chat", () => findPartner(socket));

  socket.on("next-chat", () => findPartner(socket));

  socket.on("leave-chat", () => {
    disconnectPair(socket.id, true);
  });

  socket.on("send-message", (raw) => {
    const partnerId = partnerOf.get(socket.id);
    if (!partnerId || typeof raw !== "string") return;
    const message = raw.trim().slice(0, 1000);
    if (!message) return;
    io.to(partnerId).emit("new-message", message);
  });

  socket.on("disconnect", () => disconnectPair(socket.id, true));
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, "0.0.0.0", () => console.log(`Stranger Text running on port ${PORT}`));
