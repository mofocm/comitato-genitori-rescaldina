/* Il marchio usato in grande come elemento grafico, non come francobollo in
   alto a sinistra. I tre cerchi restano un segnaposto finche non arriva il
   disegno definitivo. */
export function BrandArt() {
  return (
    <svg className="v3-open__art" viewBox="0 0 300 300" role="img" aria-label="" focusable="false">
      <circle cx="108" cy="104" r="86" fill="var(--color-navy)" />
      <circle cx="222" cy="118" r="60" fill="var(--color-ochre)" />
      <circle cx="160" cy="222" r="72" fill="var(--color-coral)" />
    </svg>
  );
}
