import { useState, type FormEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router-dom";
import { authApi } from "../../lib/api/admin";
import { Notice } from "../components/Notice";
import { Field } from "../components/ui";

export default function LoginPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");

  const login = useMutation({
    mutationFn: () => authApi.login(identifier, password),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["auth", "me"] });
      navigate("/admin/dashboard", { replace: true });
    },
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    login.mutate();
  }

  return (
    <div className="page admin-login-page" data-theme="dark">
      <div className="admin-login-card">
        <p className="admin-eyebrow">BIODATA CMS</p>
        <h1>Masuk Admin</h1>
        <p className="admin-hint">
          Kelola konten portofolio. Perubahan yang diterbitkan langsung tampil di situs publik.
        </p>

        <form className="admin-form" onSubmit={handleSubmit}>
          <Field label="Username atau email" htmlFor="login-identifier">
            <input
              id="login-identifier"
              type="text"
              autoComplete="username"
              value={identifier}
              onChange={(event) => setIdentifier(event.target.value)}
              required
            />
          </Field>

          <Field label="Password" htmlFor="login-password">
            <input
              id="login-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </Field>

          <Notice error={login.error} />

          <button className="admin-button is-primary" type="submit" disabled={login.isPending}>
            {login.isPending ? "Memeriksa…" : "Masuk"}
          </button>
        </form>

        <Link className="admin-back-link" to="/">
          ← Kembali ke situs
        </Link>
      </div>
    </div>
  );
}
