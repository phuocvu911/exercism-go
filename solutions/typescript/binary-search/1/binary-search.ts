export function find(haystack: number[], needle: number): number | never {
  let low = 0
  let high = haystack.length -1

  while (low <= high) {
    const mid = low + Math.floor((high-low)/2)
    const val = haystack[mid]
    if (needle === val ) return mid
    if (needle < val){
      high = mid -1
    } else {
      low = mid +1
    }
  }

  throw new Error('Value not in array')
}
