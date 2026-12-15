// test/promo.test.js
import { describe, it, expect } from 'vitest'
import { appliquerCodePromo } from '../src/promo.js'

describe('appliquerCodePromo', () => {
  it('retire 10% pour le code BIENVENUE10', () => {
    expect(appliquerCodePromo(100, 'BIENVENUE10')).toBe(90)
  })

  it('retire 5 € pour le code MOINS5 sans descendre sous 0 €', () => {
    expect(appliquerCodePromo(20, 'MOINS5')).toBe(15)
    expect(appliquerCodePromo(3, 'MOINS5')).toBe(0)
  })

  it('lève une erreur si le code promo est invalide', () => {
    expect(() => appliquerCodePromo(50, 'FAUX')).toThrow('Code promo invalide')
  })

  it('lève une erreur si le montant est négatif', () => {
    expect(() => appliquerCodePromo(-10, 'BIENVENUE10')).toThrow('Montant invalide')
  })

  it('lève une erreur si le montant est non numérique', () => {
    expect(() => appliquerCodePromo('50', 'BIENVENUE10')).toThrow('Montant invalide')
  })
})