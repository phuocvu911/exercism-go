export function score(x: number, y: number): number  {
  const coor = Math.sqrt(x*x + y*y)
  if (coor <= 1) return 10
  else if (coor <= 5) return 5
  else if (coor <= 10) return 1
  return 0
}

