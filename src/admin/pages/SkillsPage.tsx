import { useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { skillsApi } from "../../lib/api/admin";
import type { SkillItem } from "../../types/admin";
import { Notice } from "../components/Notice";
import { fieldError } from "../components/formErrors";
import { EmptyState, Field, LoadingState, PageHeader, StatusBadge } from "../components/ui";

const emptyForm = { nama: "", sortOrder: 0, published: true };

export default function SkillsPage() {
  const queryClient = useQueryClient();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saved, setSaved] = useState(false);

  const skillsQuery = useQuery({ queryKey: ["admin", "skills"], queryFn: skillsApi.list });

  const save = useMutation({
    mutationFn: () =>
      editingId ? skillsApi.update(editingId, form) : skillsApi.create(form),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "skills"] });
      queryClient.invalidateQueries({ queryKey: ["admin", "dashboard"] });
      setEditingId(null);
      setForm(emptyForm);
      setSaved(true);
    },
  });

  const remove = useMutation({
    mutationFn: (id: string) => skillsApi.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "skills"] });
      queryClient.invalidateQueries({ queryKey: ["admin", "dashboard"] });
    },
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaved(false);
    save.mutate();
  }

  function startEdit(skill: SkillItem) {
    setEditingId(skill.id);
    setForm({ nama: skill.nama, sortOrder: skill.sortOrder, published: skill.published });
    setSaved(false);
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
  }

  const skills = skillsQuery.data?.skills ?? [];

  return (
    <div>
      <PageHeader
        title="Skill"
        description="Daftar keahlian yang tampil bernomor pada bagian Skill di situs publik."
      />

      <section className="admin-card">
        <div className="admin-card-header">
          <h2>{editingId ? "Edit skill" : "Tambah skill"}</h2>
        </div>
        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="admin-form-grid">
            <Field label="Nama skill" htmlFor="skill-nama" error={fieldError(save.error, "nama")}>
              <input
                id="skill-nama"
                value={form.nama}
                onChange={(event) => setForm({ ...form, nama: event.target.value })}
                required
              />
            </Field>
            <Field label="Urutan" htmlFor="skill-order">
              <input
                id="skill-order"
                type="number"
                min={0}
                value={form.sortOrder}
                onChange={(event) => setForm({ ...form, sortOrder: Number(event.target.value) })}
              />
            </Field>
            <div className="admin-checkbox">
              <input
                id="skill-published"
                type="checkbox"
                checked={form.published}
                onChange={(event) => setForm({ ...form, published: event.target.checked })}
              />
              <label htmlFor="skill-published">Terbitkan</label>
            </div>
          </div>
          <Notice error={save.error} success={saved ? "Skill disimpan." : null} />
          <div className="admin-page-actions">
            <button className="admin-button is-primary" type="submit" disabled={save.isPending}>
              {save.isPending ? "Menyimpan…" : editingId ? "Simpan perubahan" : "Tambah skill"}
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
        {skillsQuery.isLoading ? <LoadingState /> : null}
        <Notice error={skillsQuery.error ?? remove.error} />
        {!skillsQuery.isLoading && skills.length === 0 ? (
          <EmptyState>Belum ada skill.</EmptyState>
        ) : null}
        {skills.length > 0 ? (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Nama</th>
                  <th>Urutan</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {skills.map((skill) => (
                  <tr key={skill.id}>
                    <td>{skill.nama}</td>
                    <td className="is-muted" data-label="Urutan">{skill.sortOrder}</td>
                    <td data-label="Status">
                      <StatusBadge published={skill.published} />
                    </td>
                    <td className="is-actions">
                      <div className="admin-row-actions">
                        <button className="admin-button is-small" type="button" onClick={() => startEdit(skill)}>
                          Edit
                        </button>
                        <button
                          className="admin-button is-small is-danger"
                          type="button"
                          onClick={() => {
                            if (window.confirm(`Hapus skill "${skill.nama}"?`)) remove.mutate(skill.id);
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
