export const institutes = [
  {
    id: "dante",
    name: "I.C. Dante Alighieri",
    committeeName: "Comitato Genitori dell'I.C. Dante Alighieri",
    href: "/comitato/#dante",
  },
  {
    id: "manzoni",
    name: "I.C. Manzoni",
    committeeName: "Comitato Genitori dell'I.C. Manzoni",
    href: "/comitato/#manzoni",
  },
] as const;

export type Institute = (typeof institutes)[number];
export type InstituteId = Institute["id"];
