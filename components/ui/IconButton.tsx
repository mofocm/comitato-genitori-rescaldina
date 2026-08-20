import type { ButtonHTMLAttributes, ReactNode } from "react";

export type IconButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "aria-label" | "children" | "type"
> & {
  icon: ReactNode;
  label: string;
  type?: "button" | "submit" | "reset";
};

export function IconButton({
  className,
  icon,
  label,
  type = "button",
  ...buttonProps
}: IconButtonProps) {
  return (
    <button
      aria-label={label}
      className={["ui-icon-button", className].filter(Boolean).join(" ")}
      type={type}
      {...buttonProps}
    >
      {icon}
    </button>
  );
}
