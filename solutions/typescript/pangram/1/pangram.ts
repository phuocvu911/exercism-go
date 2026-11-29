export function isPangram(input: string): boolean {
  const letterList = new Set<string>()
  for (let char of input.toLowerCase()) {
    if (char >= 'a' && char <= 'z'){
      letterList.add(char)
    }
  }
  return letterList.size === 26
}
