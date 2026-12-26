import { useState, type FormEvent } from "react";
import { Button } from "../../components/ui/Button";
import { TextField } from "../../components/ui/TextField";

export function ProfileForm({ onSave }: { onSave: (profile: { email: string }) => void }) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitted(true);
    if (email) onSave({ email });
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <TextField
        label="Email"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        error={submitted && !email ? "Email is required" : undefined}
      />
      <Button type="submit">Save</Button>
    </form>
  );
}
