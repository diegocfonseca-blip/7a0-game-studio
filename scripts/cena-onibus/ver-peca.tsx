// 🧪 bancada: peças do campo 2D com listras em pé e deitadas (não vai pro jogo)
import { desenharMarcadorCampo2D } from '../../src/escalacao/campo2d-marcador'
const cv = document.createElement('canvas'); cv.width = 560; cv.height = 180; document.body.appendChild(cv)
const g = cv.getContext('2d')!; g.fillStyle = '#2f7a34'; g.fillRect(0, 0, 560, 180)
const P = (x: number, cor: string, st: string[], d: boolean) => desenharMarcadorCampo2D(g, x, 80, 50, { name: '', color: cor, number: '10', portrait: null, owned: false, stripes: st, deitadas: d })
P(90, '#110D0E', ['#F5F2EF', '#B91515'], false); P(230, '#110D0E', ['#F5F2EF', '#B91515'], true); P(370, '#F5F2EF', ['#110D0E', '#B91515'], true); P(490, '#2B6CFF', [], false)
;(window as unknown as { pronto: boolean }).pronto = true
