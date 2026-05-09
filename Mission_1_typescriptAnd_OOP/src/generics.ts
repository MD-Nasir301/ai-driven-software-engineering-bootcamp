// dynamicaly generalize

const numArr: number[] = [1, 2, 3, 4, 5];

const numArr1: Array<number> = [1, 2, 3, 4, 5];

type GenericArray<T> = Array<T>;

const arrString: GenericArray<string> = ["afdas", "Nasir", "Babu"];
const arrNumber: GenericArray<number> = [2, 3, 4, 5];

const arrObj: GenericArray<{ name: string; age: number }> = [
  {
    name: "Nasir",
    age: 1,
  },
  {
    name: "Babu",
    age: 30,
  },
];
