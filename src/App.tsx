import { useState } from 'react'

// Site de teste com um produto inventado, só para treinar a publicação.
const CORES = [
  { nome: 'Terracota', cor: '#c56b3c' },
  { nome: 'Areia', cor: '#e8c48a' },
  { nome: 'Grafite', cor: '#3a3f3c' },
]

function Garrafa({ cor }: { cor: string }) {
  return (
    <svg viewBox="0 0 200 320" width="46%" style={{ position: 'relative' }} aria-hidden="true">
      <rect x="70" y="10" width="60" height="34" rx="10" fill="#1d2a22" />
      <rect x="62" y="40" width="76" height="16" rx="6" fill="#26352c" />
      <rect x="50" y="52" width="100" height="250" rx="34" fill={cor} style={{ transition: 'fill .4s' }} />
      <rect x="66" y="80" width="10" height="190" rx="5" fill="#fff" opacity=".22" />
      <text x="100" y="196" textAnchor="middle" fontFamily="Fraunces, serif" fontWeight="800" fontSize="22" fill="#f4ede1">pinhão</text>
    </svg>
  )
}

export default function App() {
  const [cor, setCor] = useState(CORES[0])
  const [pedido, setPedido] = useState(false)

  return (
    <>
      <p className="aviso">Site de teste: produto fictício, criado só para treinar a publicação.</p>
      <header>
        <div className="wrap">
          <span className="logo">pinhão</span>
          <span>Garrafas térmicas</span>
        </div>
      </header>
      <main className="wrap">
        <section className="hero">
          <div>
            <h1>Chimarrão quente do café da manhã até o fim da tarde.</h1>
            <p>A garrafa térmica Pinhão mantém a água quente por até 12 horas e cabe na mochila. Um produto inventado para este site de treino.</p>
            <div className="cores" role="group" aria-label="Escolha a cor">
              {CORES.map((c) => (
                <button key={c.nome} type="button" aria-pressed={c.nome === cor.nome} aria-label={c.nome} title={c.nome} style={{ background: c.cor }} onClick={() => setCor(c)} />
              ))}
            </div>
            <div className="preco"><b>R$ 89,90</b><s>R$ 119,90</s></div>
            <button className="btn" type="button" onClick={() => setPedido(true)}>
              {pedido ? `Pronto! Pedido de teste da cor ${cor.nome.toLowerCase()} anotado.` : 'Quero a minha'}
            </button>
          </div>
          <div className="palco"><Garrafa cor={cor.cor} /></div>
        </section>
        <section className="feat">
          <div><h2>12 horas quente</h2><p>Parede dupla de aço inox para segurar a temperatura.</p></div>
          <div><h2>1 litro</h2><p>O suficiente para uma tarde inteira de chimarrão.</p></div>
          <div><h2>Bico dosador</h2><p>A água sai na medida certa, sem queimar a erva.</p></div>
        </section>
      </main>
      <footer><div className="wrap">© 2026 Pinhão (marca fictícia). Site de teste feito por Mateus E. Telles.</div></footer>
    </>
  )
}
