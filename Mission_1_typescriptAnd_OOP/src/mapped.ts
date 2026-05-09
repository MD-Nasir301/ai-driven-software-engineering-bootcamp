// mapped types

// map

const arrayOfNum: number[] = [1, 2, 3];
const arrayOfstring: string[] = ["1", "2", "3"];

const arrayOfStringUsingMap: string[] = arrayOfNum.map((num) => num.toString());

type AreaOfnum = {
  height: number;
  width: number;
};

type Area = {
  [key in keyof AreaOfnum]: boolean;
};
