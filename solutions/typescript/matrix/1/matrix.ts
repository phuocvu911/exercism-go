export class Matrix {
  #rows: number[][]
  constructor(str: string) {
    this.#rows = str.split("\n").map((line) => line.split(" ").map(Number))
  }

  get rows(): number[][] {
    return this.#rows
  }

  get columns(): number[][] {
    return this.#rows[0].map((_, index) => this.#rows.map((row) => row[index]))
  }
}
