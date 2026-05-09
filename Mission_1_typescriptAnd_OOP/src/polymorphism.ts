// polymorphism

class Person {
  getSleeep() {
    console.log("I sleep for 8 hours. I am a normal happy person");
  }
}

class Student extends Person {
  getSleep() {
    console.log("I am a student  and I sleep for 6 hours");
  }
  name: string;
  constructor(name: string) {
    super();
    this.name = name;
  }
}

class NextLevelDeveloper extends Person {
  getSleep() {
    console.log("I am a NextLevelDeveloper and I sleep for 4 hours");
  }
}

const getSleepingHours = (pram: Person) => {
  pram.getSleeep();
};

const person1 = new Person();
const person2 = new Student("naseir");
const person3 = new NextLevelDeveloper();

getSleepingHours(person2);

//=========================================

class Shape {
  getArea(): number {
    return 0;
  }
}

class Circle extends Shape {
  radius: number;
  constructor(radius: number) {
    super();
    this.radius = radius;
  }
  getArea(): number {
    return Math.PI * this.radius * this.radius;
  }
}

class Recangle extends Shape {
  width: number;
  height: number;
  constructor(width: number, height: number) {
    super();
    this.width = width;
    this.height = height;
  }

  getArea(): number {
    return this.width * this.height;
  }
}
const getShapeArea = (obj: Shape) => {
  console.log(obj.getArea());
};

const circle = new Circle(5);
const recangle = new Recangle(5, 5);

getShapeArea(circle);
getShapeArea(recangle);
