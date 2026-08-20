import type { ReactNode } from "react";

export type SectionHeadingProps = {
  action?: ReactNode;
  description?: string;
  eyebrow?: string;
  headingLevel?: 2 | 3;
  id: string;
  title: string;
};

export function SectionHeading({
  action,
  description,
  eyebrow,
  headingLevel = 2,
  id,
  title,
}: SectionHeadingProps) {
  const Heading = `h${headingLevel}` as "h2" | "h3";

  return (
    <div aria-labelledby={id} className="ui-section-heading">
      <div className="ui-section-heading__copy">
        {eyebrow ? <p className="ui-section-heading__eyebrow">{eyebrow}</p> : null}
        <Heading className="ui-section-heading__title" id={id}>
          {title}
        </Heading>
        {description ? (
          <p className="ui-section-heading__description">{description}</p>
        ) : null}
      </div>
      {action}
    </div>
  );
}
