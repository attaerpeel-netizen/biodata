import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { projectsApi } from "../../lib/api/admin";
import type { AdminProject } from "../../types/admin";
import { Notice } from "../components/Notice";
import { EmptyState, LoadingState, PageHeader, StatusBadge } from "../components/ui";
import ProjectForm from "./ProjectForm";

export default function ProjectsPage() {
  const queryClient = useQueryClient();
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<AdminProject | null>(null);

  const projectsQuery = useQuery({
    queryKey: ["admin", "projects"],
    queryFn: projectsApi.list,
  });

  const publish = useMutation({
    mutationFn: ({ id, published }: { id: string; published: boolean }) =>
      projectsApi.setPublished(id, published),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "projects"] });
      queryClient.invalidateQueries({ queryKey: ["admin", "dashboard"] });
    },
  });

  const remove = useMutation({
    mutationFn: (id: string) => projectsApi.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "projects"] });
      queryClient.invalidateQueries({ queryKey: ["admin", "dashboard"] });
      queryClient.invalidateQueries({ queryKey: ["admin", "media"] });
    },
  });

  function openCreate() {
    setEditing(null);
    setFormOpen(true);
  }

  function openEdit(project: AdminProject) {
    setEditing(project);
    setFormOpen(true);
  }

  function handleDelete(project: AdminProject) {
    if (window.confirm(`Hapus proyek "${project.nama}"? Tindakan ini tidak bisa dibatalkan.`)) {
      remove.mutate(project.id);
    }
  }

  const projects = projectsQuery.data?.projects ?? [];

  return (
    <div>
      <PageHeader
        title="Proyek"
        description="Tambah, edit, atur urutan, dan terbitkan proyek. Proyek berstatus terbit langsung tampil di situs publik."
        actions={
          <button className="admin-button is-primary" type="button" onClick={openCreate}>
            + Tambah proyek
          </button>
        }
      />

      <Notice error={publish.error ?? remove.error} />

      <section className="admin-card">
        {projectsQuery.isLoading ? <LoadingState /> : null}
        {projectsQuery.error ? <Notice error={projectsQuery.error} /> : null}
        {!projectsQuery.isLoading && projects.length === 0 ? (
          <EmptyState>Belum ada proyek. Tambahkan proyek pertama Anda.</EmptyState>
        ) : null}

        {projects.length > 0 ? (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Proyek</th>
                  <th>Tech stack</th>
                  <th>Gambar</th>
                  <th>Urutan</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((project) => (
                  <tr key={project.id}>
                    <td>
                      <strong>{project.nama}</strong>
                      <div className="is-muted">{project.deskripsi}</div>
                    </td>
                    <td className="is-muted" data-label="Tech stack">{project.techStack.join(", ") || "—"}</td>
                    <td className="is-muted" data-label="Gambar">{project.images.length}</td>
                    <td className="is-muted" data-label="Urutan">{project.sortOrder}</td>
                    <td data-label="Status">
                      <StatusBadge published={project.published} />
                    </td>
                    <td className="is-actions">
                      <div className="admin-row-actions">
                        <button
                          className="admin-button is-small"
                          type="button"
                          onClick={() => openEdit(project)}
                        >
                          Edit
                        </button>
                        <button
                          className="admin-button is-small"
                          type="button"
                          onClick={() =>
                            publish.mutate({ id: project.id, published: !project.published })
                          }
                          disabled={publish.isPending}
                        >
                          {project.published ? "Jadikan draft" : "Terbitkan"}
                        </button>
                        <button
                          className="admin-button is-small is-danger"
                          type="button"
                          onClick={() => handleDelete(project)}
                          disabled={remove.isPending}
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

      {formOpen ? (
        <ProjectForm project={editing} onClose={() => setFormOpen(false)} />
      ) : null}
    </div>
  );
}
