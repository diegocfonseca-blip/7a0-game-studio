import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { execSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { footballEngineFingerprint } from './scripts/animation-lab/official-source/engine-fingerprint.mjs'

// selo de versão: SHA curto do commit (ou data como fallback). Aparece discreto
// no rodapé pra dar pra saber, no olho, se a pessoa está na versão nova ou no cache.
let buildId = ''
try { buildId = execSync('git rev-parse --short HEAD').toString().trim() } catch { /* sem git */ }
if (!buildId) buildId = new Date().toISOString().slice(0, 10)

export default defineConfig({
  plugins: [react(), tailwindcss(), {
    name: 'leilao-public-home',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html.replace('<!--PUBLIC_HOME-->', process.env.VITE_ONLY_GAME === 'escalacao'
          ? readFileSync(new URL('./scripts/site-info-home.html', import.meta.url), 'utf8')
          : '')
      },
    },
  }],
  base: process.env.DEPLOY_BASE ?? '/7a0-game-studio/',
  define: { __BUILD_ID__: JSON.stringify(buildId), __LEILAO_3D_ENGINE_SHA256__:JSON.stringify(footballEngineFingerprint()) },
  // 🔎 mantém os NOMES das funções/classes no build minificado — assim, quando dá
  // crash, o "stack" na tela de erro mostra o nome real (ex.: LiveScoreCard) e dá pra
  // achar EXATAMENTE onde quebrou pelo print. Custo: bundle um tico maior, nada demais.
  esbuild: { keepNames: true } as import('vite').ESBuildOptions & { keepNames: boolean },
})
