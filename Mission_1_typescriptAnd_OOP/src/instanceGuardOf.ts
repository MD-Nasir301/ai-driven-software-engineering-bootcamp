// oop : instance of type guard / type narrowing

class Person {
  name: string;

  constructor(name: string) {
    this.name = name;
  }

  getSleep(sleepingHours: number) {
    console.log(`${this.name} doinik ${sleepingHours} ghonta gomai`);
  }
}

class Student extends Person {
  constructor(name: string) {
    super(name);
  }

  doStudy(studyHours: number) {
    console.log(`${this.name} doinik ${studyHours} ghonta study kore`);
  }
}

class Teacher extends Person {
  constructor(name: string) {
    super(name);
  }

  takeClass(classHours: number) {
    console.log(`${this.name} doinik ${classHours} ghonta class kore`);
  }
}

const getUserInfo = (user: Person) => {
  if (user instanceof Student) {
    console.log(user.doStudy(6));
  } else if (user instanceof Teacher) {
    console.log(user.takeClass(4));
  } else console.log(user.getSleep(6));
};

const person1 = new Person("Abir");
const student1 = new Student("Rahim");
const teacher1 = new Teacher("Habib");

getUserInfo(person1);
getUserInfo(student1);
getUserInfo(teacher1);
