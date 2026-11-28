export class DnDCharacter {
  public static generateAbilityScore(): number {
    const d1 = randomInt(1,6)
    const d2 = randomInt(1,6)
    const d3 = randomInt(1,6)
    return d1 + d2 + d3
  }

  public static getModifierFor(abilityValue: number): number {
    return Math.floor((abilityValue-10)/2)
  }
  strength: number 
  dexterity: number 
  constitution: number 
  intelligence: number 
  wisdom: number 
  charisma: number 
  hitpoints: number 

  constructor(){
    this.strength = DnDCharacter.generateAbilityScore()
    this.dexterity = DnDCharacter.generateAbilityScore()
    this.constitution = DnDCharacter.generateAbilityScore()
    this.intelligence = DnDCharacter.generateAbilityScore()
    this.wisdom = DnDCharacter.generateAbilityScore()
    this.charisma = DnDCharacter.generateAbilityScore()
    this. hitpoints = 10 + DnDCharacter.getModifierFor(this.constitution)
  }
  
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
