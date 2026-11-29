export function hey(message: string): string {
  const clean = message.trim()

  if (clean === '') return "Fine. Be that way!"

  const isQuest = clean.endsWith("?")
  const isYell = /[A-Z]/.test(clean) && clean === clean.toUpperCase()

  if (isYell && isQuest) return "Calm down, I know what I\'m doing!"
  if (isQuest) return "Sure." 
  if (isYell) return "Whoa, chill out!" 
  return "Whatever."
}