const { createServer } = require("http");
const { Server } = require("socket.io");

const httpServer = createServer();
const io = new Server(httpServer, {
  cors: { origin: "http://localhost:5173" },
});
let crudData = [];

io.on("connection", (socket) => {
  socket.on("data", (data) => {
    console.log("🚀 ~ data:", data);
    crudData.push(data);
    console.log("🚀 ~ crudData:", crudData);
    socket.emit("crudData", crudData);
  });

  socket.on("editData", (data) => {
    console.log("🚀 ~ data:", data);
    let currentIndex = crudData.findIndex((item) => item.id === data.id);
    if (currentIndex !== -1) {
      crudData[currentIndex] = data;
    }
    console.log("🚀 ~ crudData:", crudData);
  });

  socket.on("deleteData", (id) => {
    console.log("🚀 ~ id:", id);
    crudData = crudData.filter((item) => item.id !== id);
    console.log("🚀 ~ crudData:", crudData);
  });
  setInterval(() => {
    socket.emit("crudData", crudData);
  }, 1000);
});

httpServer.listen(3000, () => {
  console.log("listening on port 3000");
});
