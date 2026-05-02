// const startTime = performance.now(); 
// for (let i = 0; i <= 10000; i++) {
//     console.log(i);
// }
// const endTime = performance.now(); 
// console.log(endTime - startTime, "take time")

console.time("loopTime");
for (let i = 0; i <= 5000; i++) {
    console.log(i);
}
console.timeEnd("loopTime")