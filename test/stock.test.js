// test/stock.test.js
import { describe, it, expect } from 'vitest'
import { verifierStock } from '../src/stock.js'

describe('verifierStock', () => {
  const stock = {
    'TSHIRT-01': 5,
    'MUG-02': 0
  }

  it('renvoie true si la quantité demandée est disponible ou exactement égale au stock', () => {
    expect(verifierStock(stock, 'TSHIRT-01', 2)).toBe(true)
    expect(verifierStock(stock, 'TSHIRT-01', 5)).toBe(true)
  })

  it('renvoie false si la quantité demandée est supérieure au stock', () => {
    expect(verifierStock(stock, 'TSHIRT-01', 6)).toBe(false)
    expect(verifierStock(stock, 'MUG-02', 1)).toBe(false)
  })

  it('lève une erreur si la référence est absente du stock', () => {
    expect(() => verifierStock(stock, 'INCONNU-99', 1)).toThrow('Produit inconnu')
  })

  it('lève une erreur si la quantité est nulle, négative ou décimale', () => {
    expect(() => verifierStock(stock, 'TSHIRT-01', 0)).toThrow('Quantité invalide')
    expect(() => verifierStock(stock, 'TSHIRT-01', -2)).toThrow('Quantité invalide')
    expect(() => verifierStock(stock, 'TSHIRT-01', 1.5)).toThrow('Quantité invalide')
  })
})