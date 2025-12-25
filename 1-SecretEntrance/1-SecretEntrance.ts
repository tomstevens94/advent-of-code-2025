import { readFileSync } from 'fs';
const input = readFileSync('1-SecretEntrance/input.txt', 'utf8');
// const input = 'L150\nL30\nR48\nL5\nR60\nL55\n\nL1\nL99\nR14\nL82'

const moves = input.trim().split('\n')
let current = 50
let countAtZero = 0

// Part 1
// moves.forEach(move => {
//   const match = move.trim().match(/([L|R])([0-9]*)/)
//   if (!match) return

//   const [_, dir, valueString] = match
//   const value = +valueString

//   if (!/^[0-9]*$/.test(valueString)) {
//     console.log('ERROR', valueString)
//   }

//   if (dir === 'L') {
//     current -= value
//     while (current < 0) {
//       current += 100
//     }
//   } else if (dir === 'R') {
//     current += value
//     while (current >= 100) {
//       current -= 100
//     }
//   } else {
//     return
//   }

//   if (current === 0) {
//     countAtZero++
//   }
// })

// Part 2
moves.forEach(move => {
  const match = move.trim().match(/([L|R])([0-9]*)/)
  if (!match) return

  const [_, dir, valueString] = match
  const value = +valueString

  if (!/^[0-9]*$/.test(valueString)) {
    console.log('ERROR', valueString)
  }
  
  if (dir === 'L') {
    current -= value

    while (current < 0) {
      countAtZero++
      current += 100
    }

    if (current === 0) {
      countAtZero++
    }
  } else if (dir === 'R') {
    current += value

    while (current >= 100) {
      countAtZero++
      current -= 100
    }
  }
})

console.log(countAtZero)
