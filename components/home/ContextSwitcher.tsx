const actions = [["Comunicazioni", "Le informazioni da non perdere", "#comunicazioni"], ["Agenda", "Incontri e prossime date", "#agenda"], ["Il Comitato", "Chi siamo e come decidiamo", "#come-funziona"], ["Risorse", "Regolamenti e documenti", "#risorse"]] as const;

export function ContextSwitcher() {
  return <nav aria-label="Accessi rapidi" className="v2-switcher">{actions.map(([title, description, href], index) => <a href={href} key={href}><span>0{index + 1}</span><strong>{title}</strong><small>{description}</small><b aria-hidden="true">↗</b></a>)}</nav>;
}
