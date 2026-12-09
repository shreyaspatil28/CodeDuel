import express from "express";
import http from "node:http";
import { Server } from "socket.io";
const app = express();
app.use(express.static("public"));
const server = http.createServer(app);
const io = new Server(server);
let online = 0;
let totalVisitors = 0;


io.on("connection", (socket) => {
    // TODO Task 1: update the counters, log the id, emit "welcome"
    online++;
    totalVisitors++;
    console.log(`connected: ${socket.id} (online: ${online})`);
    socket.emit('welcome', `Welcome! You are visitor #${totalVisitors}`);

    // TODO Task 2: listen for "shout", reply with "shouted"
    socket.on('shout', (message) => {
        socket.emit('shouted', message.toUpperCase());
    });

    // TODO Task 3: listen for "add", reply with "result" or "bad_input"
    socket.on('add', ({a, b}) => {
        if (Number.isFinite(a) && Number.isFinite(b)) {
            socket.emit('result', a + b);
        } 
        else {
            socket.emit('bad_input', "a and b must be numbers");
        }
    });

    // TODO Task 4: listen for "disconnect", update online, log the reason
    socket.on('disconnect', (reason) => {
        online--;
        console.log(`left: ${socket.id} (${reason}) (online: ${online})`);
    });
});
server.listen(3000, () => console.log("http://localhost:3000"));