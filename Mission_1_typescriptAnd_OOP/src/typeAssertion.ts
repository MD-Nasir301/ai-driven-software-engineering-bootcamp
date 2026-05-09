let anyting: any;

anyting = "adfasf";
(anyting as string).length;

const squre = (num: string | number): number | string | undefined => {
  if (typeof num === "number") {
    console.log(num * num);
    return num * num;
  } else if (typeof num === "string") {
    const [value] = num.split(" ");
    const numValue = Number(value);
    console.log(`This is a string value  ${numValue * numValue}`);
    return numValue * numValue;
  }
};

const resutl1 = squre(22) as number;
const resutl2 = squre("20 tk") as string;

type Err = {
  message: "string";
};

try {
} catch (err) {
  console.log((err as Err).message);
}
