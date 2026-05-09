// oop - class - object

// class Animal {
//   name: string;
//   species: string;
//   sound: string;

//   constructor(name: string, species: string, sound: string) {
//     this.name = name;
//     this.species = species;
//     this.sound = sound;
//   }

//   makeSound() {
//     console.log(`${this.name} make sound ${this.sound}`);
//   }
// }

class Animal {
  constructor(
    public name: string,
    public species: string,
    public sound: string,
  ) {}

  makeSound() {
    console.log(`${this.name} make sound ${this.sound}`);
  }
}

const dog = new Animal("doges bhai", "dog", "Ghew Ghew");
const cat = new Animal("catas bhai", "cat", "Mew Mew");

cat.makeSound();

console.log(dog.name);
console.log(cat);
