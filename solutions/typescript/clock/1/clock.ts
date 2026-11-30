const HOUR = 60
const DAY = HOUR * 24

export class Clock {
  private readonly totalMinutes: number //[0-1440]
  constructor(hour: number, minute: number = 0) {
    this.totalMinutes = (hour * 60 + minute + DAY*DAY) % DAY //normalize no negative value
  }

  public toString(): string {
    const h = Math.floor(this.totalMinutes / 60)
    const m = this.totalMinutes % 60
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`
  }

  public plus(minutes: number): Clock {
    return new Clock(0, this.totalMinutes + minutes)
  }

  public minus(minutes: number): Clock {
    return new Clock(0, this.totalMinutes - minutes)
  }

  public equals(other: Clock): boolean {
    return this.totalMinutes === other.totalMinutes 
  }
}

