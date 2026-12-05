import { createRoot } from 'react-dom/client'
import { SorteioGruposMundial } from '../../../src/escalacao/screens'
const nomes = ['Real Madrid','Futpoint FC','Chelsea','PSG','Bayern','Flamengo','Palmeiras','Inter','Man City','Galáticos FC','Benfica','Porto','Boca Juniors','River Plate','Juventus','Atlético de Madrid','Borussia Dortmund','Al-Hilal','Botafogo','Fluminense','Monterrey','Seattle Sounders','Al-Ahly','Urawa Reds','Mamelodi Sundowns','Espérance','Wydad','Ulsan','Auckland City','Pachuca','LA FC','Salzburg']
const times = nomes.map((name, i) => ({ id: i, name, grupo: i % 8 }))
createRoot(document.getElementById('root')!).render(<div id="ed" style={{ maxWidth: 400, padding: 10 }}><SorteioGruposMundial times={times} youId={9} /></div>)
