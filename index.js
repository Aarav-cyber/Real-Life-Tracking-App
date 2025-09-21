import express from "express";
import http from "http"; // this is for socket.io
import { Server as SocketIOServer } from "socket.io";

const app = express();
const server = http.createServer(app);

const io = new SocketIOServer(server);

app.set("view engine", "ejs");
app.set(express.static(path.join(__dirname, "public")));





io.on("connection", () => {
    console.log("New WebSocket connection");
});

app.get("/", function (_, res) {
    res.send("okay");
});

server.listen(3000, () => {
    console.log("Server is running on port 3000");
});