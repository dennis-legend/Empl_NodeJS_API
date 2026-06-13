import { EmplRepository } from "../src/repository/EmplRepository";
async function main() {

   await testGetEmployeeById();
   // await testAddEmployee();
   // await getAllEmployees();
}

async function testAddEmployee() {
    const emplRepository = new EmplRepository();
    await emplRepository.addEmployee({
      first_name: "Alice",
        last_name: "Wang",
        hire_date: new Date('2019-04-12'),
        position: "Finance Manager"
    });
}   
async function getAllEmployees() {
    const emplRepository = new EmplRepository();
    const employees = await emplRepository.getAllEmployees();
    console.log(employees);
}
async function testGetEmployeeById() {
    const emplRepository = new EmplRepository();
    const employee = await emplRepository.getEmployeeById(3);
    console.log(employee);
}

main();