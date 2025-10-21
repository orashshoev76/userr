


// task 2
// function maxNum(a) {
//     return Math.max(...a);
// }
// console.log(maxNum([3, 8, 1, 6, 2]))
// console.log(maxNum([1, 2, 5, 7, 9]))
// console.log(maxNum([1, 2, 3, 4, 5]))

// function maxNum(a) {
//     let max = a[0];
//     for (let i = 1; i < a.length; i++) {
//         if (a[i] > max) {
//             max = a[i];
//         }
//     }

//     return max;
// }
// console.log(maxNum([3, 8, 1, 6, 2]))
// console.log(maxNum([1, 2, 5, 7, 9]))
// console.log(maxNum([1, 2, 3, 4, 5]))


// task 3
// function even(a) {
//   let count = 0;

//   for (let i = 0; i < a.length; i++) {
//     if (a[i] % 2 == 0) {
//       count++; 
//     }
//   }

//   return count;
// }
// console.log(even([1, 2, 3, 4, 5, 6])) 
// console.log(even([2, 4, 6, 8]))
// console.log(even([1, 3, 5, 7, 9]))    


// task 4
// function isPresent(a, b) {
//   for (let i = 0; i < a.length; i++) {
//     if (a[i] == b) {
//       return true
//     }
//   }
//   return false
// }
// console.log(isPresent([10, 20, 30, 40, 50], 30)); 
// console.log(isPresent([1, 2, 3, 4, 5], 7));       
// console.log(isPresent([123, 222, 321], 321));     


// task 5
// function arithmetic(a) {
//     let sum = 0;

//     for (let i = 0; i < a.length; i++) {
//         sum += a[i];
//     }

//     return sum / a.length;
// }
// console.log(arithmetic([2, 4, 6, 8]));
// console.log(arithmetic([1, 4, 6, 9, 10]));
// console.log(arithmetic([2, 4]));             
