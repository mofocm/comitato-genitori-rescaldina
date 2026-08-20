export type NavigationLink = {
  readonly id: string;
  readonly label: string;
  readonly href: string;
  readonly emphasis?: boolean;
};

export const navigation = [
  { id: "home", label: "Home", href: "/", emphasis: false },
  { id: "communications", label: "Comunicazioni", href: "/comunicazioni/", emphasis: false },
  { id: "agenda", label: "Agenda", href: "/appuntamenti/", emphasis: false },
  { id: "committee", label: "Il Comitato", href: "/comitato/", emphasis: false },
  { id: "resources", label: "Risorse", href: "/risorse/", emphasis: false },
  { id: "participate", label: "Partecipa", href: "/#partecipa", emphasis: true },
] as const satisfies readonly NavigationLink[];

export const primaryNavigation = navigation.filter((link) => !link.emphasis);

export function findParticipationLink(links: readonly NavigationLink[]) {
  const link = links.find(({ emphasis }) => emphasis);
  if (!link) {
    throw new Error('La navigazione deve contenere il collegamento "Partecipa" in enfasi');
  }
  return link;
}

export const participationLink = findParticipationLink(navigation);
