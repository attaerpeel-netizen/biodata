import { useState, type FormEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { projectsApi } from "../../lib/api/admin";
import type { AdminProject, ProjectInput } from "../../types/admin";
import { MediaPicker } from "../components/MediaPicker";
import { Notice } from "../components/Notice";
import { fieldError } from "../components/formErrors";
import { Field } from "../components/ui";

interface SelectedImage {
  mediaId: string;
  url: string;
  alt: string;
}

function initialState(project: AdminProject | null): ProjectInput {
  if (!project) {
    return {
      nama: "",
      slug: "",
      deskripsi: "",
      techStack: [],
      demoUrl: "",
      githubUrl: "",
      published: false,
      sortOrder: 0,
      images: [],
    };
  }
  return {
    nama: project.nama,
    slug: project.slug,
    deskripsi: project.deskripsi,
    techStack: project.techStack,
    demoUrl: project.demoUrl ?? "",
    githubUrl: project.githubUrl ?? "",
    published: project.published,
    sortOrder: project.sortOrder,
    images: project.images.map((image) => ({ mediaId: image.mediaId, alt: image.alt })),
  };
}

export default function ProjectForm({
  project,
  onClose,
}: {
  project: AdminProject | null;
  onClose: () => void;
}) {
  const queryClient = useQueryClient();
  const [form, setForm] = useState<ProjectInput>(() => initialState(project));
  const [techText, setTechText] = useState(() => project?.techStack.join(", ") ?? "");
  const [images, setImages] = useState<SelectedImage[]>(() =>
    project
      ? project.images.map((image) => ({
          mediaId: image.mediaId,
          url: image.url,
          alt: image.alt,
        }))
      : [],
  );

  const save = useMutation({
    mutationFn: (input: ProjectInput) =>
      project ? projectsApi.update(project.id, input) : projectsApi.create(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "projects"] });
      queryClient.invalidateQueries({ queryKey: ["admin", "dashboard"] });
      onClose();
    },
  });

  function update<K extends keyof ProjectInput>(key: K, value: ProjectInput[K]) {
    setForm((previous) => ({ ...previous, [key]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    save.mutate({
      ...form,
      techStack: techText
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      images: images.map((image) => ({ mediaId: image.mediaId, alt: image.alt })),
    });
  }

  function moveImage(index: number, direction: -1 | 1) {
    setImages((previous) => {
      const next = [...previous];
      const target = index + direction;
      if (target < 0 || target >= next.length) return previous;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }

  return (
    <div className="admin-modal-backdrop">
      <div className="admin-modal" role="dialog" aria-modal="true" aria-label="Form proyek">
        <h2>{project ? "Edit Proyek" : "Proyek Baru"}</h2>

        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="admin-form-grid">
            <Field label="Nama proyek" htmlFor="project-nama" error={fieldError(save.error, "nama")}>
              <input
                id="project-nama"
                value={form.nama}
                onChange={(event) => update("nama", event.target.value)}
                required
              />
            </Field>

            <Field
              label="Slug URL"
              htmlFor="project-slug"
              hint="Kosongkan untuk dibuat otomatis dari nama."
            >
              <input
                id="project-slug"
                value={form.slug}
                onChange={(event) => update("slug", event.target.value)}
              />
            </Field>

            <Field label="Deskripsi" htmlFor="project-deskripsi" hint="Tampil di daftar proyek publik.">
              <textarea
                id="project-deskripsi"
                value={form.deskripsi}
                onChange={(event) => update("deskripsi", event.target.value)}
              />
            </Field>

            <Field label="Tech stack" htmlFor="project-tech" hint="Pisahkan dengan koma, contoh: Laravel, MySQL.">
              <input
                id="project-tech"
                value={techText}
                onChange={(event) => setTechText(event.target.value)}
                placeholder="Laravel, MySQL"
              />
            </Field>

            <Field label="Link demo" htmlFor="project-demo" hint="Opsional, harus diawali http:// atau https://">
              <input
                id="project-demo"
                value={form.demoUrl}
                onChange={(event) => update("demoUrl", event.target.value)}
              />
            </Field>

            <Field label="Link GitHub" htmlFor="project-github" hint="Opsional, harus diawali http:// atau https://">
              <input
                id="project-github"
                value={form.githubUrl}
                onChange={(event) => update("githubUrl", event.target.value)}
              />
            </Field>

            <Field label="Urutan tampil" htmlFor="project-order" hint="Angka kecil tampil lebih dulu.">
              <input
                id="project-order"
                type="number"
                min={0}
                value={form.sortOrder}
                onChange={(event) => update("sortOrder", Number(event.target.value))}
              />
            </Field>

            <div className="admin-checkbox">
              <input
                id="project-published"
                type="checkbox"
                checked={form.published}
                onChange={(event) => update("published", event.target.checked)}
              />
              <label htmlFor="project-published">Terbitkan di situs publik</label>
            </div>
          </div>

          <div>
            <p className="admin-hint">Gambar proyek (maks. 20)</p>
            <MediaPicker
              selectedIds={images.map((image) => image.mediaId)}
              onSelect={(media) => {
                if (images.some((image) => image.mediaId === media.id)) return;
                setImages((previous) => [
                  ...previous,
                  { mediaId: media.id, url: media.url, alt: media.alt || media.originalName },
                ]);
              }}
            />

            <div className="admin-selected-images">
              {images.map((image, index) => (
                <div className="admin-selected-image" key={image.mediaId}>
                  <img src={image.url} alt={image.alt} />
                  <input
                    aria-label={`Alt gambar ${index + 1}`}
                    value={image.alt}
                    onChange={(event) =>
                      setImages((previous) =>
                        previous.map((item, itemIndex) =>
                          itemIndex === index ? { ...item, alt: event.target.value } : item,
                        ),
                      )
                    }
                    placeholder="Teks alternatif gambar"
                  />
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
                      disabled={index === images.length - 1}
                    >
                      ↓
                    </button>
                    <button
                      className="admin-button is-small is-danger"
                      type="button"
                      onClick={() =>
                        setImages((previous) =>
                          previous.filter((_, itemIndex) => itemIndex !== index),
                        )
                      }
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Notice error={save.error} />

          <div className="admin-page-actions">
            <button className="admin-button is-primary" type="submit" disabled={save.isPending}>
              {save.isPending ? "Menyimpan…" : "Simpan proyek"}
            </button>
            <button className="admin-button" type="button" onClick={onClose}>
              Batal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
