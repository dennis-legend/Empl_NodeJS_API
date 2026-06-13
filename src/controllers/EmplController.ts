import { EmplRepository } from "../repository/EmplRepository";
import { Employee } from "../model/Employee";
export class EmplController {
  // Controller logic will go here
  private repository = new EmplRepository();
  // This should be typed properly based on your repository implementation

  public async getAllEmployees(req: any, res: any): Promise<void> {
    try {
      const employees = await this.repository.getAllEmployees();
      res.send(employees);
    } catch (error) {
      console.error("Error fetching employees:", error);
      res.status(500).send({ error: "Internal Server Error" });
    }
  }

  public async addEmployee(req: any, res: any): Promise<void> {
    try {
      const employee = req.body as Omit<Employee, "id">;

      await this.repository.addEmployee(employee);

      res.status(201).send({ message: "Employee added successfully" });
    } catch (error) {
      console.error("Error adding employee:", error);
      res.status(500).send({ error: "Internal Server Error" });
    }
  }

  public async getEmployeeById(req: any, res: any): Promise<void> {
    try {
      const id = parseInt(req.params.id, 10);
      const employee = await this.repository.getEmployeeById(id);
      if (employee) {
        res.send(employee);
      } else {
        res.status(404).send({ error: "Employee not found" });
      }
    } catch (error) {
      console.error("Error fetching employee by ID:", error);
      res.status(500).send({ error: "Internal Server Error" });
    }
  }

  public async deleteEmployee(req: any, res: any): Promise<void> {
    try {
      const id = parseInt(req.params.id, 10);
      await this.repository.deleteEmployee(id);
      res.send({ message: "Employee deleted successfully" });
    } catch (error) {
      console.error("Error deleting employee:", error);
      res.status(500).send({ error: "Internal Server Error" });
    }
  }

  public async updateEmployeePosition(req: any, res: any): Promise<void> {
    try {
      const id = parseInt(req.params.id, 10);
      const { position } = req.body;
      console.log("ID:", id, "New Position:", position);
      await this.repository.updateEmployeePosition(id, position);
      res.send({ message: "Employee position updated successfully" });
    } catch (error) {
      console.error("Error updating employee position:", error);
      res.status(500).send({ error: "Internal Server Error" });
    }
  }
}
