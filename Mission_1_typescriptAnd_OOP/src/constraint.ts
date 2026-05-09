// constrain : strict rules দেওয়া

type Student = {
  name: string;
  age: number;
  email: string;
};

const student1 = {
  name: "Nasir",
  age: 30,
  id: 1,
  email: "gmail",
};

const student2 = {
  id: 2,
};

const objReturn = <T extends Student>(value: T) => {
  return {
    courseName: "Programing Hero",
    ...value,
  };
};

const res1 = objReturn(student1);
//const res2 = objReturn(student2);
console.log(res1);
//console.log(res2);
