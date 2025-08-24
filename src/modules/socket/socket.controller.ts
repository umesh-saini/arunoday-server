import { Server } from "socket.io";
import http from "http";

class SocketService {
  private static instance: SocketService;
  private io: Server;

  private constructor(server: http.Server) {
    this.io = new Server(server, {
      cors: {
        origin: "*",
        methods: ["GET", "POST"],
      },
    });
    this.setupListeners();
  }

  public static initialize(server: http.Server): SocketService {
    if (!SocketService.instance) {
      SocketService.instance = new SocketService(server);
    }
    return SocketService.instance;
  }

  public static getInstance(): SocketService {
    if (!SocketService.instance) {
      throw new Error(
        "SocketService has not been initialized. Call initialize(server) first."
      );
    }
    return SocketService.instance;
  }

  private setupListeners(): void {
    this.io.on("connection", (socket) => {
      console.log("A user connected:", socket.id);

      socket.on("joinRoom", (room) => {
        socket.join(room);
        console.log(`User ${socket.id} joined room: ${room}`);
      });

      socket.on("leaveRoom", (room) => {
        socket.leave(room);
        console.log(`User ${socket.id} left room: ${room}`);
      });

      socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
      });
    });
  }

  public emitEvent(event: string, data: any): void {
    this.io.emit(event, data);
  }

  public emitToRoom(room: string, event: string, data: any): void {
    this.io.to(room).emit(event, data);
  }
}

export default SocketService;
