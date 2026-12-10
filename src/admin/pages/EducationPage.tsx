import { useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { educationApi } from "../../lib/api/admin";
import type { EducationItem } from "../../types/admin";
import { Notice } from "../components/Notice";
import { EmptyState, Field, LoadingState, PageHeader, StatusBadge } from "../components/ui";

interface FormState {
  institusi: string;
  jurusan: string;
  mulai: string;
  selesai: string;
  deskripsi: string;
  sortOrder: number;
  published: boolean;
}

const emptyForm: FormState = {
  institusi: "",
  jurusan: "",
  mulai: "",
  selesai: "",
  deskripsi: "",
  sortOrder: 0,
  published: true,
};

export default function EducationPage() {
  const queryClient = useQueryClient();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [saved, setSaved] = useState(false);

  const list = useQuery({ queryKey: ["admin", "education"], queryFn: educationApi.list });

  const save = useMutation({
    mutationFn: () =>
      editingId ? educationApi.update(editingId, form) : educationApi.create(form),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "education"] });
      setEditingId(null);
      setForm(emptyForm);
      setSaved(true);
    },
  });

  const remove = useMutation({
    mutationFn: (id: string) => educationApi.remove(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin", "education"] }),
  });

  function startEdit(item: EducationItem) {
    setEditingId(item.id);
    setForm({
      institusi: item.institusi,
      jurusan: item.jurusan,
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

  const items = list.data?.education ?? [];

  return (
    <div>
      <PageHeader
        title="Pendidikan"
        description="Kelola riwayat pendidikan. Data tersimpan di database dan tersedia melalui API."
      />

      <section className="admin-card">
        <div className="admin-card-header">
          <h2>{editingId ? "Edit pendidikan" : "Tambah pendidikan"}</h2>
        </div>
        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="admin-form-grid">
            <Field label="Institusi" htmlFor="edu-institusi">
              <input
                id="edu-institusi"
                value={form.institusi}
                onChange={(event) => setForm({ ...form, institusi: event.target.value })}
                required
              />
            </Field>
            <Field label="Jurusan" htmlFor="edu-jurusan">
              <input
                id="edu-jurusan"
                value={form.jurusan}
                onChange={(event) => setForm({ ...form, jurusan: event.target.value })}
              />
            </Field>
            <Field label="Mulai" htmlFor="edu-mulai" hint="Contoh: 2025 atau 2025-07.">
              <input
                id="edu-mulai"
                value={form.mulai}
                onChange={(event) => setForm({ ...form, mulai: event.target.value })}
                required
              />
            </Field>
            <Field label="Selesai" htmlFor="edu-selesai" hint="Kosongkan jika masih berlangsung.">
              <input
                id="edu-selesai"
                value={form.selesai}
                onChange={(event) => setForm({ ...form, selesai: event.target.value })}
              />
            </Field>
            <Field label="Urutan" htmlFor="edu-order">
              <input
                id="edu-order"
                type="number"
                min={0}
                value={form.sortOrder}
                onChange={(event) => setForm({ ...form, sortOrder: Number(event.target.value) })}
              />
            </Field>
            <div className="admin-checkbox">
              <input
                id="edu-published"
                type="checkbox"
                checked={form.published}
                onChange={(event) => setForm({ ...form, published: event.target.checked })}
              />
              <label htmlFor="edu-published">Terbitkan</label>
            </div>
            <div className="is-full">
              <Field label="Deskripsi" htmlFor="edu-deskripsi">
                <textarea
                  id="edu-deskripsi"
                  value={form.deskripsi}
                  onChange={(event) => setForm({ ...form, deskripsi: event.target.value })}
                />
              </Field>
            </div>
          </div>

          <Notice error={save.error} success={saved ? "Pendidikan disimpan." : null} />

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
        {!list.isLoading && items.length === 0 ? (
          <EmptyState>Belum ada riwayat pendidikan.</EmptyState>
        ) : null}
        {items.length > 0 ? (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Institusi</th>
                  <th>Periode</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <strong>{item.institusi}</strong>
                      <div className="is-muted">{item.jurusan || "—"}</div>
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
                            if (window.confirm(`Hapus pendidikan "${item.institusi}"?`)) remove.mutate(item.id);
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
