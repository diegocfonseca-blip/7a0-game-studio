// Sem rede nem cobrança: executa o handler real com banco e Vendria simulados.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'
import { webcrypto } from 'node:crypto'
import ts from 'typescript'
const source = readFileSync('supabase/functions/vendria-checkout/index.ts', 'utf8').replace(/^import .*\n/gm, '')
const compiled = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.None } }).outputText
async function checkout({ plano = 'craque_completo', subscription = null, coracao = false, loggedIn = true, oferta = 'lenda-1590', dbError = null, count = 0 } = {}) {
  let handler; const orders = []; const inserted = []
  const db = {
    auth: { getUser: async () => ({ data: { user: loggedIn ? { email: 'teste@example.invalid' } : null } }) },
    rpc: async () => ({ data: coracao }),
    from(table) {
      const query = {
        select() { return this }, eq() { return this },
        maybeSingle: async () => ({ data: subscription, error: dbError }),
        gte: async () => ({ count }),
        insert: async row => { inserted.push({ table, row }); return { error: null } },
      }; return query
    },
  }
  vm.runInNewContext(compiled, {
    Deno: { env: { get: () => 'fixture' }, serve: fn => { handler = fn } },
    createClient: () => db, Response, console, crypto: webcrypto,
    fetch: async (url, options) => { orders.push({ url, ...options, body: JSON.parse(options.body) }); return new Response(JSON.stringify({ data: { id: 'fixture-order', checkoutUrl: 'https://checkout.example.invalid' } })) },
  })
  const response = await handler(new Request('https://example.invalid', { method: 'POST', headers: { Authorization: 'Bearer fixture', 'Content-Type': 'application/json' }, body: JSON.stringify({ plano, oferta }) }))
  return { status: response.status, body: await response.json(), orders, inserted }
}
for (const [plano, coracao, expected] of [['craque_completo', false, 1590], ['craque_completo', true, 795], ['craque_salas', false, 990], ['craque_salas', true, 495]]) {
 const r = await checkout({ plano, coracao }); assert.equal(r.status, 200); assert.equal(r.orders.length, 1)
 assert.equal(r.orders[0].body.totalInCents, expected)
 assert.equal(r.orders[0].body.billing.type, 'SUBSCRIPTION')
 assert.deepEqual(r.orders[0].body.allowedPaymentMethods, ['PIX_AUTOMATIC'])
 assert.equal(r.inserted[0].row.plano, plano, 'ID histórico preservado')
 assert.ok(!r.orders[0].url.includes('subscriptions/'), 'nenhum contrato existente editado')
}
const future = '2099-12-31T00:00:00Z'
for (const [subscription, target, expected] of [
 [{ plano: 'craque_completo', valido_ate: future, valor: 14.9 }, 'craque_completo', 'ja_tem'],
 [{ plano: 'craque_completo', valido_ate: future, valor: 7.45 }, 'craque_salas', 'ja_tem'],
 [{ plano: 'craque_salas', valido_ate: future }, 'craque_completo', 'troca_assinatura'],
 [{ plano: 'craque_salas', valido_ate: future, cancelada_em: '2026-12-01' }, 'craque_completo', 'troca_assinatura'],
]) {
 const before = JSON.stringify(subscription), r = await checkout({ subscription, plano: target })
 assert.equal(r.status, 409); assert.equal(r.body.erro, expected); assert.equal(r.orders.length, 0)
 assert.equal(r.inserted.length, 0); assert.equal(JSON.stringify(subscription), before)
}
for (const options of [{ loggedIn: false }, { dbError: { message: 'offline' } }, { count: 6 }, { plano: 'inventado' }, { oferta: '' }]) {
 const r = await checkout(options); assert.ok(r.status >= 400); assert.equal(r.orders.length, 0)
}
assert.equal((await checkout({ subscription: { plano: 'craque_completo', valido_ate: '2000-01-01' } })).status, 200)
console.log('✅ checkout: preço novo/50%, Salas intacto, contratos antigos preservados, sem cobrança dupla e sem pedido sem login/consulta')
