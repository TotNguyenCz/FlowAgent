const mandates = [
  { name: 'Arc USDC Treasury', state: 'Active', budget: '125,000 / 500,000 USDC', risk: 'Within policy' },
  { name: 'Operations reserve', state: 'Paused', budget: '0 / 50,000 USDC', risk: 'No new actions' },
];

export default function DashboardPage() {
  return <main className="shell">
    <nav><strong>FlowAgent</strong><span>Dashboard</span><span>Mandates</span><span>Approvals</span><span>Audit log</span></nav>
    <header><div><p className="eyebrow">ORGANIZATION / DEMO TREASURY</p><h1>Controlled capital operations</h1><p>Agent proposals remain within the mandates your team defines.</p></div><button className="primary">Create mandate</button></header>
    <section className="metrics" aria-label="Treasury overview">
      <Metric label="Managed USDC" value="1,250,000" detail="Arc Testnet · observed 2 min ago" />
      <Metric label="Pending approvals" value="2" detail="1 expires in 4h 12m" />
      <Metric label="Policy decisions today" value="18" detail="16 allowed · 2 require approval" />
    </section>
    <section className="grid"><div className="card wide"><div className="section-title"><h2>Mandates</h2><a href="#">View all</a></div><table><thead><tr><th>Mandate</th><th>Status</th><th>Daily budget</th><th>Policy</th></tr></thead><tbody>{mandates.map((mandate) => <tr key={mandate.name}><td>{mandate.name}</td><td><Status state={mandate.state} /></td><td>{mandate.budget}</td><td>{mandate.risk}</td></tr>)}</tbody></table></div>
      <aside className="card"><div className="section-title"><h2>Needs review</h2><Status state="Pending" /></div><h3>Rebalance USDC reserve</h3><p className="amount">75,000 USDC</p><p>Agent proposal · Arc Testnet</p><p className="warning">Exceeds auto-execution limit. 1 approval required.</p><button className="secondary">Review proposal</button></aside></section>
    <section className="card"><div className="section-title"><h2>Latest decision</h2><Status state="Simulated" /></div><p><strong>Swap candidate was simulated.</strong> Policy evaluation passed 8 rules; action awaits the configured approval threshold before execution.</p><p className="meta">Mandate v3 · Decision dc_8f2… · 2026-07-24 15:40 UTC+07</p></section>
  </main>;
}
function Metric({ label, value, detail }: { label: string; value: string; detail: string }) { return <article className="metric"><p>{label}</p><strong>{value}</strong><small>{detail}</small></article>; }
function Status({ state }: { state: 'Active' | 'Paused' | 'Pending' | 'Simulated' }) { return <span className={`status ${state.toLowerCase()}`}>{state}</span>; }
