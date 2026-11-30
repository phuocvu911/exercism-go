export class Robot {
  #name: string
  static used: Set<string> = new Set() 
  constructor() {
    this.#name = Robot.generateName()
  }

  static generateName(): string{
    let name: string
    //generate the new name until it not collies with used one
    do {
      name = randomLetter() + randomLetter() + randomDigits()
    } while (Robot.used.has(name))
    Robot.used.add(name)
    return name
  }

  public get name(): string {
    return this.#name
  }

  public resetName(): void {
      
      this.#name = Robot.generateName()
      
  }

  public static releaseNames(): void {
    Robot.used.clear()
  }
}

function randomLetter(): string {
  return String.fromCharCode(65 + Math.floor(Math.random() * 26)); // 'A'..'Z'
}

function randomDigits(): string {
  return String(Math.floor(Math.random() * 1000)).padStart(3, '0'); // '000'..'9999'
}
