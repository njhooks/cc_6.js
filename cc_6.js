class Employee {
  constructor(name, department) {
    this.name = name;
    this.department = department;
  }

  describe() {
    return `${this.name} works in ${this.department}`;
  }
}

class Manager extends Employee {
  constructor(name, department, teamSize) {
    super(name, department);
    this.teamSize = teamSize;
  }

  describe() {
    return `${this.name} manages a team of ${this.teamSize} in ${this.department}`;
  }
}

class Company {
  constructor(name) {
    this.name = name;
    this.employees = [];
  }

  addEmployee(employee) {
    this.employees.push(employee);
  }

  listEmployees() {
    this.employees.forEach(e => console.log(e.describe()));
  }
}

const company = new Company("Example Corp");

const emp1 = new Employee("Alice Johnson", "Finance");
const emp2 = new Employee("Marcus Lee", "Marketing");
const mgr1 = new Manager("Sonia Patel", "Marketing", 8);
const mgr2 = new Manager("Travis Kim", "Engineering", 12);

company.addEmployee(emp1);
company.addEmployee(emp2);
company.addEmployee(mgr1);
company.addEmployee(mgr2);

company.listEmployees();
