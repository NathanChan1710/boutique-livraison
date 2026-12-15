// src/facture.js
import { calculerTotal } from './panier.js'
import { appliquerCodePromo } from './promo.js'
import { calculerFrais } from './livraison.js'

function arrondir2Decimales(valeur) {
  return Math.round(valeur * 100) / 100
}

export function calculerFacture(articles, options = {}) {
  const { code, express = false } = options
  const sousTotal = arrondir2Decimales(calculerTotal(articles))
  const apresRemise = arrondir2Decimales(
    code !== undefined ? appliquerCodePromo(sousTotal, code) : sousTotal
  )
  const frais = arrondir2Decimales(calculerFrais(apresRemise, express))
  const total = arrondir2Decimales(apresRemise + frais)

  return {
    sousTotal,
    apresRemise,
    frais,
    total
  }
}