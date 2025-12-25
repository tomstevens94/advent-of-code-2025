import { readFileSync } from 'fs';

// const input = readFileSync('6-TrashCompactor/input.txt', 'utf8');
const input = '123 328  51 64 \n 45 64  387 23 \n  6 98  215 314\n*   +   *   +  '

// let columns: string[][] = []

// Part 1
// input
//   .split('\n')
//   .map(row => row
//     .trim()
//     .split(/\s+/)
//     .map((element, i) => i >= columns.length ? columns.push([element]) : columns[i].push(element))
// )

// const totals = columns.map((nums) => {
//   const op = nums.pop()
//   console.log('nums', nums, op)

//   switch (op) {
//     case '+': {
//       return nums.reduce((total, curr) => total + +curr, 0)
//     }
//     case '*': {
//       return nums.reduce((total, curr) => total * +curr, 1)
//     }
//     default: return 0
//   }
// })

// console.log(totals.reduce((total, curr) => total + curr, 0))

// Part 2

let columns = []

const rows = input.split('\n')

console.log(rows)