import { createPool, Pool } from "mysql2/promise";
import { dbConfig } from "../config/dbConfig";
import { Employee } from "../model/Employee";

export class EmplRepository {
  private connection: Pool = createPool(dbConfig);

  async getAllEmployees(): Promise<Employee[]> {
    const [rows] = await this.connection.query("SELECT * FROM employees");
    return rows as Employee[];
  }

  async addEmployee(employee: Omit<Employee, "id">): Promise<void> {
    const { first_name, last_name, hire_date, position } = employee;
    await this.connection.query(
      "INSERT INTO employees (first_name, last_name, hire_date, position) VALUES (?, ?, ?, ?)",
      [first_name, last_name, hire_date, position],
    );
    console.log("Employee added successfully");
  }

  async getEmployeeById(id: number): Promise<Employee | undefined> {
    const [rows] = await this.connection.query(
      "SELECT * FROM employees WHERE id = ?",
      [id],
    );
    const employees = rows as Employee[];
    return employees.length > 0 ? employees[0] : undefined;
  }

  async updateEmployeePosition(id: number, newPosition: string): Promise<void> {
    await this.connection.query(
      "UPDATE employees SET position = ? WHERE id = ?",
      [newPosition, id],
    );
    console.log("Employee position updated successfully");
  }

  async deleteEmployee(id: number): Promise<void> {
    await this.connection.query("DELETE FROM employees WHERE id = ?", [id]);
    console.log("Employee deleted successfully");
  }
}
