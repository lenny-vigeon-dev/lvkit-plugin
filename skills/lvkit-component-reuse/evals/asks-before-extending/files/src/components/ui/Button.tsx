import type { ButtonHTMLAttributes } from "react";

export function Button({ className = "", ...buttonProps }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={`button ${className}`} {...buttonProps} />;
}
