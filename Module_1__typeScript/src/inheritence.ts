class Person {
  title: string;
  name: string;
  age: number;
  address: string;

  constructor(title: string, name: string, age: number, address: string) {
    this.title = title;
    this.name = name;
    this.age = age;
    this.address = address;
  }
  getSleep(sleepingHours: number) {
    console.log(`${this.title} ${this.name} ${sleepingHours} gonta gumai`);
  }
}

class Student extends Person {}

const stuent1 = new Student("Studen", "Mr. Fakibaz", 18, "Dhaka");
stuent1.getSleep(16);

class Teacher extends Person {
  designation: string;

  constructor(
    title: string,
    name: string,
    age: number,
    address: string,
    designation: string,
  ) {
    super(title, name, age, address);
    this.designation = designation;
  }
  getSleep(sleepingHours: number) {
    console.log(`${this.title} ${this.name} ${sleepingHours} gonta gumai`);
  }
}
const teacher1 = new Teacher("Teacher", "Mr. Expert", 30, "Dhaka", "Senior");

teacher1.getSleep(10);
