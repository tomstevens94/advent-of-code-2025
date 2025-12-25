import { readFileSync } from 'fs';
const input = readFileSync('2-GiftShop/input.txt', 'utf8');
// const input = '11-22,95-115,998-1012,1188511880-1188511890,222220-222224,1698522-1698528,446443-446449,38593856-38593862,565653-565659,824824821-824824827,2121212118-2121212124'
// const input = '11-22,95-115,998-1012,1188511880-1188511890,222220-222224,1698522-1698528,446443-446449,38593856-38593862,565653-565659,824824821-824824827,2121212118-2121212124'

const invalidIds: number[] = []

const isTwoRepititions = (idString: string) => {
  if (idString.length % 2 === 1) return false

  const firstHalf = idString.slice(0, idString.length / 2)
  const secondHalf = idString.slice(-idString.length / 2)
  
  if (firstHalf === secondHalf) {
    return true
  }
}

const cache: Record<number, number[]> = {}
const isNRepititions = (idString: string) => {
  const getFactors = () => {
    let tempFactors = []

    for (let factor = 0; factor <= idString.length / 2; factor++) {
      if (idString.length % factor === 0) {
        tempFactors.push(factor)
      }
    }

    cache[idString.length] = tempFactors
    return tempFactors
  }

  const factors = idString.length in cache ? cache[idString.length] : getFactors()

  return factors.some(factor => {
    const sections = []
    for (let i = 0; i < idString.length; i += factor) {
      sections.push(idString.slice(i, i + factor))
    }
    if (new Set(sections).size === 1) {
      console.log(idString, factor)
    }
    return new Set(sections).size === 1
  })
}

const ranges = input.split(',').forEach(range => {
  const [minString, maxString] = range.split('-')
  const min = +minString
  const max = +maxString
  
  for (let id = min; id <= max; id++) {
    // if (isTwoRepititions(id.toString())) {
    //   invalidIds.push(id)
    // }
    if (isNRepititions(id.toString())) {
      invalidIds.push(id) 
    }
  }
})

const total = invalidIds.reduce((total, curr) => total + curr, 0)

console.log(total)
