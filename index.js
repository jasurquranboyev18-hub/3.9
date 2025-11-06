// 1 masala

// function yaqin(arr, R) {
//   let eng = [arr[0], arr[1]]
//   let farq = Math.abs(R - (arr[0] + arr[1]))

//   for (let i = 1; i < arr.length - 1; i++) {
//     let sum = arr[i] + arr[i + 1]
//     let yangi = Math.abs(R - sum)
//     if (yangi < farq) {
//       farq = yangi
//       eng = [arr[i], arr[i + 1]]
//     }
//   }
//   return eng
// }

// console.log(yaqin([2, 5, 8, 12, 3], 10)) 


// 2 masala

// function Qosh(arr) {
//   let birinchi = arr.find(x => x % 2 == 0) 
//   if (birinchi === undefined) return arr    

//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] % 2 == 0) arr[i] += birinchi
//   }
//   return arr
// }

// console.log(Qosh([3, 4, 7, 6, 2]))


// 3 masala  

// function Qosh(arr) {
//   let oxirgi = arr.filter(x => x % 2 != 0).pop() 
//   if (oxirgi === undefined) return arr         

//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] % 2 != 0) arr[i] += oxirgi
//   }
//   return arr
// }

// console.log(Qosh([2, 3, 4, 5, 6])) 


// 4 masala 


// function almashtir(arr) {
//   let a = Math.max(...arr)
//   let b = Math.min(...arr)
//   let i = arr.indexOf(a)
//   let j = arr.indexOf(b)
//   arr[i] = b
//   arr[j] = a
//   return arr
// }

// console.log(almashtir([4, 9, 2, 7, 1])) 

// 5 masala 


// function nol(arr) {
//   let max = Math.max(...arr)
//   let min = Math.min(...arr)
//   let a = arr.indexOf(max)
//   let b = arr.indexOf(min)

//   if (a > b) [a, b] = [b, a]  

//   for (let i = a + 1; i < b; i++) {
//     arr[i] = 0
//   }

//   return arr
// }

// console.log(nol([4, 9, 2, 7, 1])) 


// 6 masala 

// function rev(arr) {
//   if (arr.length <= 2) return arr; 
//   let mid = arr.slice(1, -1).reverse() 
//   return [arr[0], ...mid, arr[arr.length - 1]]
// }

// console.log(rev([1,2,3,4,5,6])) 

// 7 masala 

// function ochir(arr, k) {
//   arr.splice(k, 1) 
//   return arr
// }


// console.log(ochir([10, 20, 30, 40, 50], 2)) 


// 8 masala 
// function Takror(arr) {
//   if (arr.length === 0) return []
//   let natija = [arr[0]]

//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] !== arr[i - 1]) natija.push(arr[i])
//   }

//   return natija
// }


// console.log(Takror([11,12,12,21,31,11])) 

// 9 masala 

// function uchratish(arr) {
//   let count = {}
//   for (let x of arr) count[x] = (count[x] || 0) + 1

//   return arr.filter(x => count[x] >= 3)
// }


// console.log(uchratish([1,2,2,3,3,3,4,4,4,4])) 


// 10 masala 


// function juftIndexSum(arr) {
//   let sum = 0
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] % 2 === 0) sum += i
//   }
//   return sum
// }


// console.log(juftIndexSum([1,2,3,4,5,6])) 

