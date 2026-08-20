export type NavigationLink = {
  readonly id: string;
  readonly label: string;
  readonly href: string;
  readonly emphasis?: boolean;
};

export const navigation = [
  { id: "home", label: "Home", href: "/" },
  { id: "communications", label: "Comunicazioni", href: "/comunicazioni/" },
  { id: "agenda", label: "Agenda", href: "/appuntamenti/" },
  { id: "committee", label: "Il Comitato", href: "/comitato/" },
  { id: "resources", label: "Risorse", href: "/risorse/" },
  { id: "participate", label: "Partecipa", href: "/#partecipa", emphasis: true },
] as const satisfies readonly NavigationLink[];

export const primaryNavigation = navigation.filter((link) => !link.emphasis);
export const participationLink = navigation.find((link) => link.emphasis)!;
