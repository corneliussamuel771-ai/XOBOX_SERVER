import {server} from "socket.io";

let io;

export const initSocket = (server) => {
    io = new Server(server, {
        cors:{
            origin: "*",
        },
    });

    io.on("connection", (socket) =>{
        console.log("User connected", socket.id);

        socket.on("join", (userId) =>{
            socket.join(userId); // join room = userId
        });
    });
};

export const getIO = () => {
    if (!io) throw new Error("socket not initialized");
     return io;
};