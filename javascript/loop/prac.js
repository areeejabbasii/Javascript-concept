//for loop
for (let i = 0; i < 5; i++) {
    console.log("Hello World"); 
}

//while loop
let count = 0;
while (count < 5) {
    console.log("pakistan");
    count++;
}
//do while loop
let j = 0;
do {    
    console.log("Hello");
    j++;
} while (j < 5);
//for of loop
let arr = [1, 2, 3, 4, 5];
for (let value of arr) {
    console.log(value);
}
//for in loop
let obj = {a: 1, b: 2, c: 3};       
for (let key in obj) {
    console.log(key + ": " + obj[key]);
}