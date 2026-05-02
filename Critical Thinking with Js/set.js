const mySet = new Set ();

mySet.add(1);
mySet.add(2)
mySet.add(1)
console.log(mySet)


const arr =  [1,2,3,6,2,1,5,4,15,4,2,5,1,3]
const uniqueSet = new Set(arr)
console.log(uniqueSet)
const uniqueArr = [...uniqueSet]
console.log(uniqueArr)

console.log(mySet.has(2))