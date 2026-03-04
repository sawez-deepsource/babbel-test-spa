import React from "react";

interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: "primary" | "secondary";
  disabled?: boolean;
}

// Babbel has react/require-default-props: off
export function Button({ label, onClick, variant, disabled }: ButtonProps) {
  const className = `btn btn-${variant ?? "primary"}`;

  return (
    <button className={className} onClick={onClick} disabled={disabled}>
      {label}
    </button>
  );
}

// Babbel has react/function-component-definition: off
const IconButton: React.FC<{ icon: string; onClick: () => void }> = ({
  icon,
  onClick,
}) => (
  <button onClick={onClick} aria-label={icon}>
    {icon}
  </button>
);

export { IconButton };
