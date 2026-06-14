import express, { Application, Router } from "express";
import { EmplController } from "../controllers/EmplController";
import cors from "cors";

export class EmplRoutes {
  private router: Router = Router();
  private app: Application;
  private controller: EmplController = new EmplController();

  constructor(app: Application) {
    this.app = app;
    this.router.use(express.json());
    this.router.use(cors({
      origin:"*",
      // methods: ["GET", "POST", "DELETE", "PUT"],
      // allowedHeaders: ["Content-Type", "Authorization"],
    }));
    this.app.use("/api", this.router);
  }
  public loadRoutes(): void {
    this.router.get("/", (req, res) => {
      res.send("Hello Employee API");
    });
    this.router.get(
      "/getAllEmployees",
      (req, res) => this.controller.getAllEmployees(req, res),
      //
      //this.controller.getAllEmployees.bind(this.controller),
    );
    this.router.post("/addEmployee", (req, res) =>
      this.controller.addEmployee(req, res),
    );
    this.router.get("/getEmployeeById/:id", (req, res) =>
      this.controller.getEmployeeById(req, res),
    );
    this.router.delete("/deleteEmployee/:id", (req, res) =>
      this.controller.deleteEmployee(req, res),
    );
    this.router.post("/updateEmployeePosition/:id", (req, res) =>
      this.controller.updateEmployeePosition(req, res),
    );
  }
}
