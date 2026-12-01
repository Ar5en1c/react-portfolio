// Original diagrams, not product screenshots. Labels only restate facts from the linked READMEs.
export default function ProjectVisual({ id }) {
  if (id === 'youxai') return <div className="product-diagram">
    <div className="product-brand">you<span>✳</span>ai<span className="product-caption">PRIVATE JOB SEARCH</span></div>
    <div className="browser-diagram">
      <div className="browser-chrome"><span>● ● ●</span><span>youxai.app</span><span>↗</span></div>
      <div className="browser-content">
        <span className="diagram-kicker">TRACK / FILL / SCORE</span>
        <h4>Your profile<br/>stays on your device.</h4>
        <div className="pipeline"><span>Track <b>01</b></span><span>Fill <b>02</b></span><span>Score fit <b>03</b></span></div>
        <div className="local-model"><span className="model-symbol">✳</span><div><strong>Gemma 4 E2B</strong><span>LiteRT-LM web runtime</span></div><span className="lock-symbol">LOCAL</span></div>
      </div>
    </div>
    <span className="diagram-note">BROWSER → LOCAL MODEL</span>
  </div>;
  if (id === 'gemma') return <div className="compute-diagram">
    <div className="compute-heading"><span>GEMMA 4</span><span>E2B / WEBGPU</span></div>
    <div className="layer-stack">{Array.from({ length: 12 }, (_, i) => <i key={i} style={{ '--i': i }}><span>{String(i + 1).padStart(2, '0')}</span></i>)}</div>
    <div className="compute-bottom"><span>35 LAYERS<br/><b>15 PRODUCE KV CACHE</b></span><span className="compute-arrow">↗</span></div>
    <span className="diagram-note">HAND-WRITTEN WGSL / CLEAN-ROOM / ALPHA</span>
  </div>;
  if (id === 'subgroup') return <div className="debug-diagram">
    <span className="diagram-kicker">KERNEL COMPARISON / 59 PAIRS</span>
    <div className="kernel-grid">{Array.from({ length: 59 }, (_, i) => <i key={i} className={[5, 14, 26, 33, 42, 54].includes(i) ? 'divergent' : ''}/>)}</div>
    <div className="debug-result"><span><i/> 53 MATCHED</span><span><i/> 6 DIVERGENT</span></div>
    <strong>Six of 59 kernels<br/>diverged.</strong>
    <span className="diagram-note">NVIDIA / WINDOWS / SUBGROUP REDUCTIONS</span>
  </div>;
  return <div className="meter-diagram">
    <span className="diagram-kicker">HEADROOM / DEVICE BANDWIDTH</span>
    <div className="meter-bars">{Array.from({ length: 28 }, (_, i) => <i key={i} style={{ '--height': `${20 + ((i * 17) % 65)}%`, '--i': i }}/>)}</div>
    <div className="meter-axis"><span>PROBE 01 → 03</span><span>ILLUSTRATIVE</span></div>
    <span className="diagram-note">ILLUSTRATION / THREE PROBES + GEMV LADDER</span>
  </div>;
}
