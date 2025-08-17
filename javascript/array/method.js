/**
 * Common Array Methods in JavaScript
 */

// 1. push() - Add elements to the end
const arr1 = [1, 2, 3];
arr1.push(4); // [1, 2, 3, 4]

// 2. pop() - Remove last element
arr1.pop(); // [1, 2, 3]

// 3. shift() - Remove first element
const arr2 = [10, 20, 30];
arr2.shift(); // [20, 30]

// 4. unshift() - Add elements to the beginning
arr2.unshift(5); // [5, 20, 30]

// 5. slice() - Get a portion of the array
const arr3 = [1, 2, 3, 4, 5];
const sliced = arr3.slice(1, 4); // [2, 3, 4]

// 6. splice() - Add/remove elements at any position
arr3.splice(2, 1, 99); // [1, 2, 99, 4, 5]

// 7. forEach() - Iterate over elements
arr3.forEach((item) => console.log(item));

// 8. map() - Create a new array by transforming elements
const doubled = arr3.map((item) => item * 2); // [2, 4, 198, 8, 10]

// 9. filter() - Create a new array with elements that pass a test
const filtered = arr3.filter((item) => item > 2); // [99, 4, 5]

// 10. reduce() - Reduce array to a single value
const sum = arr3.reduce((acc, curr) => acc + curr, 0); // 1+2+99+4+5 = 111

// 11. find() - Find first element matching a condition
const found = arr3.find((item) => item > 10); // 99

// 12. includes() - Check if array contains a value
const has99 = arr3.includes(99); // true

// 13. indexOf() - Get index of a value
const idx = arr3.indexOf(99); // 2

// 14. sort() - Sort array
const arr4 = [3, 1, 4, 2];
arr4.sort(); // [1, 2, 3, 4]

// 15. reverse() - Reverse array
arr4.reverse(); // [4, 3, 2, 1]