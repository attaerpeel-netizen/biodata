import { useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { authApi, settingsApi } from "../../lib/api/admin";
import type { SiteSettings } from "../../types/admin";
import { Notice } from "../components/Notice";
import { Field, LoadingState, PageHeader } from "../components/ui";

function SettingsForm({ initial }: { initial: SiteSettings }) {
  const queryClient = useQueryClient();
  const [form, setForm] = useState<SiteSettings>(initial);
  const [saved, setSaved] = useState(false);

  const save = useMutation({
    mutationFn: () => settingsApi.update(form),
    onSuccess: (result) => {
      queryClient.setQueryData(["admin", "settings"], result);
      setSaved(true);
    },
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaved(false);
    save.mutate();
  }

  return (
    <form className="admin-form" onSubmit={handleSubmit}>
      <div className="admin-form-grid">
        <Field label="Judul situs" htmlFor="settings-title" hint="Dipakai sebagai document.title.">
          <input
            id="settings-title"
            value={form.siteTitle}
            onChange={(event) => setForm({ ...form, siteTitle: event.target.value })}
            required
          />
        </Field>
        <Field label="Warna tema" htmlFor="settings-color" hint="Format #RRGGBB.">
          <input
            id="settings-color"
            value={form.themeColor}
            onChange={(event) => setForm({ ...form, themeColor: event.target.value })}
            required
          />
        </Field>
        <div className="is-full">
          <Field label="Meta description" htmlFor="settings-description">
            <textarea
              id="settings-description"
              value={form.metaDescription}
              onChange={(event) => setForm({ ...form, metaDescription: event.target.value })}
            />
          </Field>
        </div>
      </div>

      <Notice error={save.error} success={saved ? "Pengaturan disimpan." : null} />

      <div className="admin-page-actions">
        <button className="admin-button is-primary" type="submit" disabled={save.isPending}>
          {save.isPending ? "Menyimpan…" : "Simpan pengaturan"}
        </button>
      </div>
    </form>
  );
}

function PasswordForm() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  const change = useMutation({
    mutationFn: () => authApi.changePassword(currentPassword, newPassword),
    onSuccess: () => {
      setMessage("Password berhasil diubah.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    },
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    if (newPassword.length < 8) {
      setMessage("Password baru minimal 8 karakter.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setMessage("Konfirmasi password tidak sama.");
      return;
    }
    change.mutate();
  }

  return (
    <form className="admin-form" onSubmit={handleSubmit}>
      <div className="admin-form-grid">
        <Field label="Password saat ini" htmlFor="password-current">
          <input
            id="password-current"
            type="password"
            autoComplete="current-password"
            value={currentPassword}
            onChange={(event) => setCurrentPassword(event.target.value)}
            required
          />
        </Field>
        <Field label="Password baru" htmlFor="password-new" hint="Minimal 8 karakter.">
          <input
            id="password-new"
            type="password"
            autoComplete="new-password"
            value={newPassword}
            onChange={(event) => setNewPassword(event.target.value)}
            required
          />
        </Field>
        <Field label="Konfirmasi password baru" htmlFor="password-confirm">
          <input
            id="password-confirm"
            type="password"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            required
          />
        </Field>
      </div>

      <Notice error={change.error} success={message} />

      <div className="admin-page-actions">
        <button className="admin-button is-primary" type="submit" disabled={change.isPending}>
          {change.isPending ? "Menyimpan…" : "Ubah password"}
        </button>
      </div>
    </form>
  );
}

export default function SettingsPage() {
  const settingsQuery = useQuery({
    queryKey: ["admin", "settings"],
    queryFn: settingsApi.get,
  });

  return (
    <div>
      <PageHeader
        title="Pengaturan"
        description="Identitas situs, meta SEO dasar, dan keamanan akun admin."
      />

      {settingsQuery.isLoading ? <LoadingState /> : null}
      {settingsQuery.error ? <Notice error={settingsQuery.error} /> : null}

      {settingsQuery.data ? (
        <section className="admin-card">
          <div className="admin-card-header">
            <div>
              <h2>Identitas situs</h2>
              <p className="admin-hint">
                Perubahan judul dan meta diterapkan pada kunjungan berikutnya ke situs publik.
              </p>
            </div>
          </div>
          <SettingsForm initial={settingsQuery.data.settings} />
        </section>
      ) : null}

      <section className="admin-card">
        <div className="admin-card-header">
          <div>
            <h2>Keamanan akun</h2>
            <p className="admin-hint">Mengubah password akan mengakhiri sesi lain yang aktif.</p>
          </div>
        </div>
        <PasswordForm />
      </section>
    </div>
  );
}
