export type NavigationLink = {
  readonly id: string;
  readonly label: string;
  readonly href: string;
  readonly emphasis?: boolean;
};

// "Unisciti" e non "Contatti": l'azione che si vuole e quella,
// e il nome della voce deve dire cosa succede quando ci clicchi.
export const navigation = [
  { id: "home", label: "Home", href: "/", emphasis: false },
  { id: "committee", label: "Il Comitato", href: "/comitato/", emphasis: false },
  { id: "agenda", label: "Appuntamenti", href: "/appuntamenti/", emphasis: false },
  { id: "updates", label: "Comunicazioni e iniziative", href: "/aggiornamenti/", emphasis: false },
  { id: "documents", label: "Documenti", href: "/documenti/", emphasis: false },
  { id: "join", label: "Unisciti", href: "/unisciti/", emphasis: true },
] as const satisfies readonly NavigationLink[];

export const primaryNavigation = navigation.filter((link) => !link.emphasis);

export function findParticipationLink(links: readonly NavigationLink[]) {
  const link = links.find(({ emphasis }) => emphasis);
  if (!link) {
    throw new Error('La navigazione deve contenere il collegamento "Unisciti" in enfasi');
  }
  return link;
}

export const participationLink = findParticipationLink(navigation);
