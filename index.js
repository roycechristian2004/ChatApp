const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path'); // We are adding this line

// --- DETECTIVE CODE ---
console.log("-----------------------------------------");
console.log("Hello! I am starting up...");
console.log("The current directory I am running from is:");
console.log(process.cwd()); // This prints the folder you are in

const publicFolderPath = path.join(process.cwd(), 'public');
console.log("I will look for the index.html file in this exact folder:");
console.log(publicFolderPath); // This prints the full path to the 'public' folder
console.log("-----------------------------------------");
// --- END OF DETECTIVE CODE ---

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(publicFolderPath));

io.on('connection', (socket) => {
    console.log('A user connected');
    socket.on('chat message', (msg) => {
        console.log('Message: ' + msg);
        io.emit('chat message', msg);
    });
    socket.on('disconnect', () => {
        console.log('user disconnected');
    });
});

server.listen(3001, () => {
    console.log('Server running on port 3001');
});