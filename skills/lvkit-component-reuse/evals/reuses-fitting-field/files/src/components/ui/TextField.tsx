/**
 * ---
 * component: TextField
 * category: input
 * description: Single-line text input with label, hint and error message. Use for any short free text in a form.
 * ---
 */
import { useId, type InputHTMLAttributes } from "react";

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
  error?: string;
}

export function TextField({ label, hint, error, ...inputProps }: TextFieldProps) {
  const id = useId();
  return (
    <div className="text-field">
      <label htmlFor={id}>{label}</label>
      <input id={id} aria-invalid={Boolean(error)} {...inputProps} />
      {hint && <p className="text-field__hint">{hint}</p>}
      {error && <p className="text-field__error" role="alert">{error}</p>}
    </div>
  );
}
