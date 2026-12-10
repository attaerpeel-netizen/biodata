import { useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { hobbiesApi } from "../../lib/api/admin";
import type { AdminHobby, HobbyInput } from "../../types/admin";
import { MediaPicker } from "../components/MediaPicker";
import { Notice } from "../components/Notice";
import { EmptyState, Field, LoadingState, PageHeader, StatusBadge } from "../components/ui";

interface FormState {
  nama: string;
  sortOrder: number;
  published: boolean;
  images: { mediaId: string; url: string; alt: string }[];
}

const emptyForm: FormState = {
  nama: "",
  sortOrder: 0,
  published: true,
  images: [],
};

export default function HobbiesPage() {
  const queryClient = useQueryClient();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [saved, setSaved] = useState(false);

  const list = useQuery({ queryKey: ["admin", "hobbies"], queryFn: hobbiesApi.list });

  const save = useMutation({
    mutationFn: () => {
      const payload: HobbyInput = {
        nama: form.nama,
        sortOrder: form.sortOrder,
        published: form.published,
        images: form.images.map((image) => ({ mediaId: image.mediaId })),
      };
      return editingId
        ? hobbiesApi.update(editingId, payload)
        : hobbiesApi.create(payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "hobbies"] });
      setEditingId(null);
      setForm(emptyForm);
      setSaved(true);
    },
  });

  const remove = useMutation({
    mutationFn: (id: string) => hobbiesApi.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "hobbies"] });
      if (editingId) {
        setEditingId(null);
        setForm(emptyForm);
      }
    },
  });

  function startEdit(hobby: AdminHobby) {
    setEditingId(hobby.id);
    setForm({
      nama: hobby.nama,
      sortOrder: hobby.sortOrder,
      published: hobby.published,
      images: hobby.images.map((image) => ({
        mediaId: image.mediaId,
        url: image.url,
        alt: image.alt,
      })),
    });
    setSaved(false);
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
    setSaved(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaved(false);
    save.mutate();
  }

  function moveImage(index: number, direction: -1 | 1) {
    setForm((previous) => {
      const next = [...previous.images];
      const target = index + direction;
      if (target < 0 || target >= next.length) return previous;
      [next[index], next[target]] = [next[target], next[index]];
      return { ...previous, images: next };
    });
  }

  const hobbies = list.data?.hobbies ?? [];

  return (
    <div>
      <PageHeader
        title="Hobi"
        description="Kelola hobi beserta galeri gambarnya. Hobi berstatus terbit tampil di bagian Hobi pada situs publik."
      />

      <section className="admin-card">
        <div className="admin-card-header">
          <h2>{editingId ? "Edit hobi" : "Tambah hobi"}</h2>
        </div>
        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="admin-form-grid">
            <Field label="Nama hobi" htmlFor="hobby-nama">
              <input
                id="hobby-nama"
                value={form.nama}
                onChange={(event) => setForm({ ...form, nama: event.target.value })}
                required
              />
            </Field>
            <Field label="Urutan" htmlFor="hobby-order">
              <input
                id="hobby-order"
                type="number"
                min={0}
                value={form.sortOrder}
                onChange={(event) => setForm({ ...form, sortOrder: Number(event.target.value) })}
              />
            </Field>
            <div className="admin-checkbox">
              <input
                id="hobby-published"
                type="checkbox"
                checked={form.published}
                onChange={(event) => setForm({ ...form, published: event.target.checked })}
              />
              <label htmlFor="hobby-published">Terbitkan</label>
            </div>
          </div>

          <div>
            <p className="admin-hint">Gambar galeri hobi (maks. 10)</p>
            <MediaPicker
              selectedIds={form.images.map((image) => image.mediaId)}
              onSelect={(media) => {
                if (form.images.some((image) => image.mediaId === media.id)) return;
                setForm((previous) => ({
                  ...previous,
                  images: [
                    ...previous.images,
                    { mediaId: media.id, url: media.url, alt: media.alt || media.originalName },
                  ],
                }));
              }}
            />

            <div className="admin-selected-images">
              {form.images.map((image, index) => (
                <div className="admin-selected-image" key={image.mediaId}>
                  <img src={image.url} alt={image.alt} />
                  <span className="admin-media-meta">
                    {image.alt || image.mediaId}
                    <br />
                    Teks alternatif diatur di halaman Media.
                  </span>
                  <div className="admin-selected-actions">
                    <button
                      className="admin-button is-small"
                      type="button"
                      onClick={() => moveImage(index, -1)}
                      disabled={index === 0}
                    >
                      ↑
                    </button>
                    <button
                      className="admin-button is-small"
                      type="button"
                      onClick={() => moveImage(index, 1)}
                      disabled={index === form.images.length - 1}
                    >
                      ↓
                    </button>
                    <button
                      className="admin-button is-small is-danger"
                      type="button"
                      onClick={() =>
                        setForm((previous) => ({
                          ...previous,
                          images: previous.images.filter((_, itemIndex) => itemIndex !== index),
                        }))
                      }
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Notice error={save.error} success={saved ? "Hobi disimpan." : null} />

          <div className="admin-page-actions">
            <button className="admin-button is-primary" type="submit" disabled={save.isPending}>
              {save.isPending ? "Menyimpan…" : "Simpan"}
            </button>
            {editingId ? (
              <button className="admin-button" type="button" onClick={cancelEdit}>
                Batal
              </button>
            ) : null}
          </div>
        </form>
      </section>

      <section className="admin-card">
        {list.isLoading ? <LoadingState /> : null}
        <Notice error={list.error ?? remove.error} />
        {!list.isLoading && hobbies.length === 0 ? (
          <EmptyState>Belum ada hobi.</EmptyState>
        ) : null}
        {hobbies.length > 0 ? (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Hobi</th>
                  <th>Gambar</th>
                  <th>Urutan</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {hobbies.map((hobby) => (
                  <tr key={hobby.id}>
                    <td>
                      <strong>{hobby.nama}</strong>
                    </td>
                    <td className="is-muted" data-label="Gambar">
                      {hobby.images.length}
                    </td>
                    <td className="is-muted" data-label="Urutan">
                      {hobby.sortOrder}
                    </td>
                    <td data-label="Status">
                      <StatusBadge published={hobby.published} />
                    </td>
                    <td className="is-actions">
                      <div className="admin-row-actions">
                        <button
                          className="admin-button is-small"
                          type="button"
                          onClick={() => startEdit(hobby)}
                        >
                          Edit
                        </button>
                        <button
                          className="admin-button is-small is-danger"
                          type="button"
                          onClick={() => {
                            if (window.confirm(`Hapus hobi "${hobby.nama}"?`)) {
                              remove.mutate(hobby.id);
                            }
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
