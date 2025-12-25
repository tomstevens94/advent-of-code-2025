import { readFileSync } from 'fs';
const input = readFileSync('3-Lobby/input.txt', 'utf8');
// const input = '987654321111111\n811111111111119\n234234234234278\n818181911112111'

const rows = input.split('\n')

// Part 1
// const maxPowers = rows.map(row => {
//   console.log(row)
//   let firstIndex = 0
  
//   for (let i = 0; i < row.length - 1; i++) {
//     if (i < row.length - 1 && +row[i] > +row[firstIndex]) {
//       firstIndex = i
//     }
//   }

//   let secondIndex = firstIndex + 1
  
//   for (let i = firstIndex + 1; i < row.length; i++) {
//     if (+row[i] > +row[secondIndex]) {
//       secondIndex = i
//     }
//   }

//   // console.log(row[firstIndex], row[secondIndex])

//   return +(row[firstIndex] + row[secondIndex])
// })

// Part 2
const maxPowers = rows.map(row => {
  const indexes: number[] = []

  for (let i = 0; i < 12; i++) {
    const minIndex = indexes.length ? indexes[indexes.length - 1] + 1 : 0
  
    const maxIndex = row.length - (12 - i)
    
    let maxIndexInRange = indexes.length ? minIndex : 0
    for (let index = minIndex; index <= maxIndex; index++) {
      if (row[index] > row[maxIndexInRange]) {
        maxIndexInRange = index
      }
    }
    indexes.push(maxIndexInRange)
  }

  console.log(row, indexes, +indexes.map(index => row[index]).join(''))

  return +indexes.map(index => row[index]).join('')
})

console.log(maxPowers.reduce((total, curr) => total + curr, 0))