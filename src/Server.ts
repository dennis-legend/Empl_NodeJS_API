import express from "express";
import { EmplRoutes } from "./routes/EmplRoutes";
export class Server {
  // private static instance: Server;
  private app = express();
  private routes = new EmplRoutes(this.app);

  public startServer(port: number): void {
    this.routes.loadRoutes();
    const server = this.app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
    server.on("error", (err) => {
      console.error("Server error:", err);
    });
  }
}
