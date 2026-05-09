interface Developer<T, X = null> {
  name: string;
  salary: number;
  device: {
    brand: string;
    model: string;
    releasedYear: string;
  };
  smartWatch: T;
  bike?: X;
}

interface PoorWatch {
  heartRate: string;
  stopwatch: boolean;
}
interface RichWatch {
  heartRate: string;
  callSupport: boolean;
  calculator: boolean;
  AiFeature: boolean;
}
interface Bick {
  brand: "Yamaha";
  engineCapacity: "200cc";
}

const poorDeveloper: Developer<PoorWatch, Bick> = {
  name: "Mr. Poor",
  salary: 20,
  device: {
    brand: "lenevo",
    model: "A412",
    releasedYear: "2022",
  },
  smartWatch: {
    heartRate: "120",
    stopwatch: true,
  },
};

const richDeveloper: Developer<RichWatch> = {
  name: "Mr. Rich",
  salary: 100,
  device: {
    brand: "hp",
    model: "EliteBook",
    releasedYear: "2026",
  },
  smartWatch: {
    heartRate: "120",
    callSupport: true,
    calculator: true,
    AiFeature: true,
  },
};

console.log(poorDeveloper);
