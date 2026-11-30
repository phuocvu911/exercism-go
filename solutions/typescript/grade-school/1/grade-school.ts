export class GradeSchool {
  #g: Map<number, string[]> = new Map()
  roster(): Roster {
    const res: Roster = {}
    const sortedKeys = [...this.#g.keys()].sort((a,b) => a-b)

    for (let key of sortedKeys) {
      res[key] = [...(this.#g.get(key) ?? [])]
    }
    return res
  }

  add(name: string, grade: number): boolean {
    //check if name is unique in the same grade
    const names = this.#g.get(grade) ?? []
    if (names.includes(name)) return false

    //delete a name from another grade
    for (let [g, names] of this.#g) {
      const i = names.indexOf(name)
      if (i === -1) continue
      names.splice(i, 1)
      if (names.length === 0) this.#g.delete(g)
    }
 
    names.push(name)
    names.sort()
    this.#g.set(grade, names)
    return true
  }

  grade(grade: number): string[] {
    return [...(this.#g.get(grade) ?? [])] //so the caller can't modify our arr
  }
}

export type Roster = Record<number, string[]>;
