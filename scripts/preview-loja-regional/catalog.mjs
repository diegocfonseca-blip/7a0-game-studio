// Private storefront preview. Supply a country resolved by the server.
// BR delegates to the existing storefront so its offers and subscriptions stay intact.
export function regionalStorefront(country) {
  const code = typeof country === 'string' ? country.trim().toUpperCase() : ''
  if (!/^[A-Z]{2}$/.test(code) || ['XX', 'ZZ', 'T1'].includes(code)) {
    return { view: 'unavailable' }
  }
  if (code === 'BR') return { view: 'existing-br-store' }
  return {
    view: 'international-preview',
    currency: 'USD',
    checkoutEnabled: false,
    offers: [
      { name: 'Lenda', cents: 799, billing: 'monthly' },
      { name: 'Fundador', cents: 3999, billing: 'lifetime' }
    ]
  }
}
