"use client";

import { useState } from "react";
import { Button, Input } from "@vulcan/ui";

export function SignupForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const error = submitted && !email.includes("@") ? "Adresse email invalide" : undefined;

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      style={{ display: "grid", gap: "1rem", maxWidth: "22.5rem" }}
    >
      <Input
        label="Email"
        type="email"
        required
        placeholder="nom@exemple.fr"
        hint="Nous ne la partagerons jamais."
        error={error}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <Button type="submit">S'inscrire</Button>
    </form>
  );
}
