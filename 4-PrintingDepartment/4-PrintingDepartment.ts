import { readFileSync } from 'fs';

const input = readFileSync('4-PrintingDepartment/input.txt', 'utf8');
// const input = '..@@.@@@@.\n@@@.@.@.@@\n@@@@@.@.@@\n@.@@@@..@.\n@@.@@@@.@@\n.@@@@@@@.@\n.@.@.@.@@@\n@.@@@.@@@@\n.@@@@@@@@.\n@.@.@@@.@.'

let grid = input.split('\n').map(row => row.split(''))

let count = 0

// Part 1
// grid.forEach((row, y) => {
//   row.forEach((cell, x) => {
//     const neighbourCoordinates = [
//       [x - 1, y - 1],
//       [x, y - 1],
//       [x + 1, y - 1],
//       [x - 1, y],
//       [x + 1, y],
//       [x - 1, y + 1],
//       [x, y + 1],
//       [x + 1, y + 1]
//     ]

//     if (cell !== '@') {
//       return
//     }

//     let filledNeighbours = 0

//     neighbourCoordinates.forEach(([neighbourX, neighbourY]) => {
//       if (neighbourX < 0 || neighbourY < 0 || neighbourX >= row.length || neighbourY >= grid.length) {
//         return 
//       }

//       const neighbour = grid[neighbourY][neighbourX]

//       if (neighbour === '@') {
//         filledNeighbours++
//       }
//     })

//     if (filledNeighbours < 4) {
//       console.log(filledNeighbours, x, y)
//       count++
//       test.push({x, y})
//     }
//   })
// })

// Part 2
const removeCells = () => {
  const removableCells: {x: number; y: number}[] = []

  grid.forEach((row, y) => {
    row.forEach((cell, x) => {
      const neighbourCoordinates = [
        [x - 1, y - 1],
        [x, y - 1],
        [x + 1, y - 1],
        [x - 1, y],
        [x + 1, y],
        [x - 1, y + 1],
        [x, y + 1],
        [x + 1, y + 1]
      ]

      if (cell !== '@') {
        return
      }

      let filledNeighbours = 0

      neighbourCoordinates.forEach(([neighbourX, neighbourY]) => {
        if (neighbourX < 0 || neighbourY < 0 || neighbourX >= row.length || neighbourY >= grid.length) {
          return 
        }

        const neighbour = grid[neighbourY][neighbourX]

        if (neighbour === '@') {
          filledNeighbours++
        }
      })

      if (filledNeighbours < 4) {
        count++
        removableCells.push({x, y})
      }
    })
  })

  
  count += removableCells.length  
  removableCells.forEach(({x: remX, y:  remY}) => grid[remY][remX] = '.')

  return removableCells.length
}

const recursive = () => {
  const removedCells = removeCells()

  if (removedCells > 0) {
    recursive()
  }

  return count
}

// Wierd but correct - shrug
console.log(recursive() / 2)