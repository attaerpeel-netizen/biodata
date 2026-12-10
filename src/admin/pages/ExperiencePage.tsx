import { useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { experienceApi } from "../../lib/api/admin";
import type { ExperienceItem } from "../../types/admin";
import { Notice } from "../components/Notice";
import { EmptyState, Field, LoadingState, PageHeader, StatusBadge } from "../components/ui";

interface FormState {
  posisi: string;
  organisasi: string;
  lokasi: string;
  mulai: string;
  selesai: string;
  deskripsi: string;
  sortOrder: number;
  published: boolean;
}

const emptyForm: FormState = {
  posisi: "",
  organisasi: "",
  lokasi: "",
  mulai: "",
  selesai: "",
  deskripsi: "",
  sortOrder: 0,
  published: true,
};

export default function ExperiencePage() {
  const queryClient = useQueryClient();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [saved, setSaved] = useState(false);

  const list = useQuery({ queryKey: ["admin", "experience"], queryFn: experienceApi.list });

  const save = useMutation({
    mutationFn: () =>
      editingId ? experienceApi.update(editingId, form) : experienceApi.create(form),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "experience"] });
      setEditingId(null);
      setForm(emptyForm);
      setSaved(true);
    },
  });

  const remove = useMutation({
    mutationFn: (id: string) => experienceApi.remove(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin", "experience"] }),
  });

  function startEdit(item: ExperienceItem) {
    setEditingId(item.id);
    setForm({
      posisi: item.posisi,
      organisasi: item.organisasi,
      lokasi: item.lokasi,
      mulai: item.mulai,
      selesai: item.selesai ?? "",
      deskripsi: item.deskripsi,
      sortOrder: item.sortOrder,
      published: item.published,
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaved(false);
    save.mutate();
  }

  const experiences = list.data?.experiences ?? [];

  return (
    <div>
      <PageHeader
        title="Pengalaman"
        description="Kelola pengalaman organisasi atau kerja. Data tersimpan di database dan tersedia melalui API."
      />

      <section className="admin-card">
        <div className="admin-card-header">
          <h2>{editingId ? "Edit pengalaman" : "Tambah pengalaman"}</h2>
        </div>
        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="admin-form-grid">
            <Field label="Posisi" htmlFor="exp-posisi">
              <input
                id="exp-posisi"
                value={form.posisi}
                onChange={(event) => setForm({ ...form, posisi: event.target.value })}
                required
              />
            </Field>
            <Field label="Organisasi / perusahaan" htmlFor="exp-org">
              <input
                id="exp-org"
                value={form.organisasi}
                onChange={(event) => setForm({ ...form, organisasi: event.target.value })}
                required
              />
            </Field>
            <Field label="Lokasi" htmlFor="exp-lokasi">
              <input
                id="exp-lokasi"
                value={form.lokasi}
                onChange={(event) => setForm({ ...form, lokasi: event.target.value })}
              />
            </Field>
            <Field label="Mulai" htmlFor="exp-mulai" hint="Contoh: 2025-01 atau 2025.">
              <input
                id="exp-mulai"
                value={form.mulai}
                onChange={(event) => setForm({ ...form, mulai: event.target.value })}
                required
              />
            </Field>
            <Field label="Selesai" htmlFor="exp-selesai" hint="Kosongkan jika masih berlangsung.">
              <input
                id="exp-selesai"
                value={form.selesai}
                onChange={(event) => setForm({ ...form, selesai: event.target.value })}
              />
            </Field>
            <Field label="Urutan" htmlFor="exp-order">
              <input
                id="exp-order"
                type="number"
                min={0}
                value={form.sortOrder}
                onChange={(event) => setForm({ ...form, sortOrder: Number(event.target.value) })}
              />
            </Field>
            <div className="is-full">
              <Field label="Deskripsi" htmlFor="exp-deskripsi">
                <textarea
                  id="exp-deskripsi"
                  value={form.deskripsi}
                  onChange={(event) => setForm({ ...form, deskripsi: event.target.value })}
                />
              </Field>
            </div>
            <div className="admin-checkbox">
              <input
                id="exp-published"
                type="checkbox"
                checked={form.published}
                onChange={(event) => setForm({ ...form, published: event.target.checked })}
              />
              <label htmlFor="exp-published">Terbitkan</label>
            </div>
          </div>

          <Notice error={save.error} success={saved ? "Pengalaman disimpan." : null} />

          <div className="admin-page-actions">
            <button className="admin-button is-primary" type="submit" disabled={save.isPending}>
              {save.isPending ? "Menyimpan…" : "Simpan"}
            </button>
            {editingId ? (
              <button
                className="admin-button"
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm(emptyForm);
                }}
              >
                Batal
              </button>
            ) : null}
          </div>
        </form>
      </section>

      <section className="admin-card">
        {list.isLoading ? <LoadingState /> : null}
        <Notice error={list.error ?? remove.error} />
        {!list.isLoading && experiences.length === 0 ? (
          <EmptyState>Belum ada pengalaman.</EmptyState>
        ) : null}
        {experiences.length > 0 ? (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Posisi</th>
                  <th>Periode</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {experiences.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <strong>{item.posisi}</strong>
                      <div className="is-muted">{item.organisasi}</div>
                    </td>
                    <td className="is-muted" data-label="Periode">
                      {item.mulai} — {item.selesai ?? "Sekarang"}
                    </td>
                    <td data-label="Status">
                      <StatusBadge published={item.published} />
                    </td>
                    <td className="is-actions">
                      <div className="admin-row-actions">
                        <button className="admin-button is-small" type="button" onClick={() => startEdit(item)}>
                          Edit
                        </button>
                        <button
                          className="admin-button is-small is-danger"
                          type="button"
                          onClick={() => {
                            if (window.confirm(`Hapus pengalaman "${item.posisi}"?`)) remove.mutate(item.id);
                          }}
                        >
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
      </section>
    </div>
  );
}
