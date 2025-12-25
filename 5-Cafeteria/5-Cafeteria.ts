import { readFileSync } from 'fs';

const input = readFileSync('5-Cafeteria/input.txt', 'utf8');
// const input = '3-5\n10-14\n16-20\n12-18\n\n1\n5\n8\n11\n17\n32'

const [idRangesString, idsString] = input.split('\n\n')

const idRanges = idRangesString.split('\n').map(str => str.split('-').map(s => +s))
const ids = idsString.split('\n').map(e => +e)

// Part 1
const fresh = ids.filter(id => {
  return idRanges.some(([min, max]) => {
    return id >= min && id <= max
  })
})

// Part 2
const freshIds = new Set()

const overlapsHandled: [number, number][] = []

console.log(
  idRanges.forEach(([min, max]) => {
    // console.log((max - min) + 1)
    // for (let id = min; id <= max; id++) {
    //   freshIds.add(id)
    // }
  }, 0)
)