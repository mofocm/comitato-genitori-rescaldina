import { siteConfig } from "../../config/site";

export function Participation() {
  return <section className="v2-participation" id="partecipa" aria-labelledby="partecipa-title"><div><p className="v2-kicker">Partecipa</p><h2 id="partecipa-title">La scuola cambia<br />quando ci siamo.</h2></div><div className="v2-participation__copy"><p>Alle riunioni dei Comitati di Istituto può partecipare qualsiasi genitore: per ascoltare, portare un’esigenza o proporre un’iniziativa.</p><a href={`mailto:${siteConfig.email}`}><span>Scrivici</span><strong>{siteConfig.email}</strong><b aria-hidden="true">↗</b></a><div className="v2-participation__soon"><span>Canale principale</span><strong>Community WhatsApp — prossimamente</strong></div></div></section>;
}
