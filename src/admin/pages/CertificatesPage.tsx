import { useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { certificatesApi } from "../../lib/api/admin";
import type { CertificateItem } from "../../types/admin";
import { MediaPicker } from "../components/MediaPicker";
import { Notice } from "../components/Notice";
import { EmptyState, Field, LoadingState, PageHeader, StatusBadge } from "../components/ui";

interface FormState {
  nama: string;
  penerbit: string;
  tanggal: string;
  credentialUrl: string;
  mediaId: string | null;
  mediaUrl: string | null;
  sortOrder: number;
  published: boolean;
}

const emptyForm: FormState = {
  nama: "",
  penerbit: "",
  tanggal: "",
  credentialUrl: "",
  mediaId: null,
  mediaUrl: null,
  sortOrder: 0,
  published: true,
};

export default function CertificatesPage() {
  const queryClient = useQueryClient();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [showPicker, setShowPicker] = useState(false);
  const [saved, setSaved] = useState(false);

  const list = useQuery({ queryKey: ["admin", "certificates"], queryFn: certificatesApi.list });

  const save = useMutation({
    mutationFn: () => {
      const payload = {
        nama: form.nama,
        penerbit: form.penerbit,
        tanggal: form.tanggal,
        credentialUrl: form.credentialUrl,
        mediaId: form.mediaId,
        sortOrder: form.sortOrder,
        published: form.published,
      };
      return editingId
        ? certificatesApi.update(editingId, payload)
        : certificatesApi.create(payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "certificates"] });
      queryClient.invalidateQueries({ queryKey: ["admin", "dashboard"] });
      setEditingId(null);
      setForm(emptyForm);
      setShowPicker(false);
      setSaved(true);
    },
  });

  const remove = useMutation({
    mutationFn: (id: string) => certificatesApi.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "certificates"] });
      queryClient.invalidateQueries({ queryKey: ["admin", "dashboard"] });
    },
  });

  function startEdit(item: CertificateItem) {
    setEditingId(item.id);
    setForm({
      nama: item.nama,
      penerbit: item.penerbit,
      tanggal: item.tanggal ?? "",
      credentialUrl: item.credentialUrl ?? "",
      mediaId: item.mediaId,
      mediaUrl: item.mediaUrl,
      sortOrder: item.sortOrder,
      published: item.published,
    });
    setShowPicker(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaved(false);
    save.mutate();
  }

  const items = list.data?.certificates ?? [];

  return (
    <div>
      <PageHeader
        title="Sertifikat"
        description="Kelola sertifikat beserta gambar dan tautan kredensial."
      />

      <section className="admin-card">
        <div className="admin-card-header">
          <h2>{editingId ? "Edit sertifikat" : "Tambah sertifikat"}</h2>
        </div>
        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="admin-form-grid">
            <Field label="Nama sertifikat" htmlFor="cert-nama">
              <input
                id="cert-nama"
                value={form.nama}
                onChange={(event) => setForm({ ...form, nama: event.target.value })}
                required
              />
            </Field>
            <Field label="Penerbit" htmlFor="cert-penerbit">
              <input
                id="cert-penerbit"
                value={form.penerbit}
                onChange={(event) => setForm({ ...form, penerbit: event.target.value })}
              />
            </Field>
            <Field label="Tanggal" htmlFor="cert-tanggal" hint="Contoh: 2025-06-01.">
              <input
                id="cert-tanggal"
                value={form.tanggal}
                onChange={(event) => setForm({ ...form, tanggal: event.target.value })}
              />
            </Field>
            <Field label="URL kredensial" htmlFor="cert-url">
              <input
                id="cert-url"
                value={form.credentialUrl}
                onChange={(event) => setForm({ ...form, credentialUrl: event.target.value })}
                placeholder="https://…"
              />
            </Field>
            <Field label="Urutan" htmlFor="cert-order">
              <input
                id="cert-order"
                type="number"
                min={0}
                value={form.sortOrder}
                onChange={(event) => setForm({ ...form, sortOrder: Number(event.target.value) })}
              />
            </Field>
            <div className="admin-checkbox">
              <input
                id="cert-published"
                type="checkbox"
                checked={form.published}
                onChange={(event) => setForm({ ...form, published: event.target.checked })}
              />
              <label htmlFor="cert-published">Terbitkan</label>
            </div>
          </div>

          <div>
            <div className="admin-upload-row">
              <span className="admin-hint">Gambar sertifikat (opsional)</span>
              <button
                className="admin-button is-small"
                type="button"
                onClick={() => setShowPicker((value) => !value)}
              >
                {showPicker ? "Tutup pemilih" : "Pilih gambar"}
              </button>
              {form.mediaUrl ? (
                <button
                  className="admin-button is-small is-danger"
                  type="button"
                  onClick={() => {
                    setForm({ ...form, mediaId: null, mediaUrl: null });
                  }}
                >
                  Lepas gambar
                </button>
              ) : null}
            </div>

            {showPicker ? (
              <MediaPicker
                selectedIds={form.mediaId ? [form.mediaId] : []}
                onSelect={(media) => {
                  setForm({ ...form, mediaId: media.id, mediaUrl: media.url });
                  setShowPicker(false);
                }}
              />
            ) : null}

            {form.mediaUrl ? (
              <img
                src={form.mediaUrl}
                alt="Pratinjau sertifikat"
                style={{ width: 180, height: 120, objectFit: "cover", marginTop: 10 }}
              />
            ) : null}
          </div>

          <Notice error={save.error} success={saved ? "Sertifikat disimpan." : null} />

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
          <EmptyState>Belum ada sertifikat.</EmptyState>
        ) : null}
        {items.length > 0 ? (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Nama</th>
                  <th>Penerbit</th>
                  <th>Tanggal</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <strong>{item.nama}</strong>
                      {item.credentialUrl ? (
                        <div className="is-muted">
                          <a href={item.credentialUrl} target="_blank" rel="noreferrer">
                            Kredensial ↗
                          </a>
                        </div>
                      ) : null}
                    </td>
                    <td className="is-muted" data-label="Penerbit">{item.penerbit || "—"}</td>
                    <td className="is-muted" data-label="Tanggal">{item.tanggal ?? "—"}</td>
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
                            if (window.confirm(`Hapus sertifikat "${item.nama}"?`)) remove.mutate(item.id);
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
