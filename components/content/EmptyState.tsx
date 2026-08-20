export function EmptyState({ description, title }: { description: string; title: string }) {
  return <div className="v2-empty"><span aria-hidden="true">○</span><div><strong>{title}</strong><p>{description}</p></div></div>;
}
