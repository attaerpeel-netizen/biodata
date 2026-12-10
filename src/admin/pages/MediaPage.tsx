import { useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { mediaApi } from "../../lib/api/admin";
import type { MediaItem } from "../../types/admin";
import { Notice } from "../components/Notice";
import { EmptyState, LoadingState, PageHeader } from "../components/ui";

function MediaTile({ media }: { media: MediaItem }) {
  const queryClient = useQueryClient();
  const [alt, setAlt] = useState(media.alt);
  const [copied, setCopied] = useState(false);

  const updateAlt = useMutation({
    mutationFn: () => mediaApi.updateAlt(media.id, alt),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin", "media"] }),
  });

  const remove = useMutation({
    mutationFn: () => mediaApi.remove(media.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "media"] });
      queryClient.invalidateQueries({ queryKey: ["admin", "dashboard"] });
    },
  });

  async function copyUrl() {
    try {
      await navigator.clipboard.writeText(media.url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="admin-media-tile">
      <img src={media.url} alt={media.alt || media.originalName} loading="lazy" />
      <div className="admin-media-meta">
        {media.originalName}
        <br />
        {media.width ?? "?"}×{media.height ?? "?"} · {Math.round(media.size / 1024)} KB
      </div>
      <input
        className="admin-field"
        aria-label={`Alt untuk ${media.originalName}`}
        value={alt}
        placeholder="Teks alternatif"
        onChange={(event) => setAlt(event.target.value)}
        style={{
          padding: "7px 9px",
          border: "1px solid var(--border)",
          color: "var(--text)",
          background: "transparent",
          font: "inherit",
          fontSize: 12,
        }}
      />
      <div className="admin-row-actions">
        <button
          className="admin-button is-small"
          type="button"
          onClick={() => updateAlt.mutate()}
          disabled={updateAlt.isPending}
        >
          Simpan alt
        </button>
        <button className="admin-button is-small" type="button" onClick={() => void copyUrl()}>
          {copied ? "Tersalin" : "Salin URL"}
        </button>
        <button
          className="admin-button is-small is-danger"
          type="button"
          onClick={() => {
            if (window.confirm(`Hapus media "${media.originalName}"?`)) remove.mutate();
          }}
          disabled={remove.isPending}
        >
          Hapus
        </button>
      </div>
      {remove.error ? <p className="admin-field-error">{remove.error.message}</p> : null}
    </div>
  );
}

export default function MediaPage() {
  const queryClient = useQueryClient();
  const fileInput = useRef<HTMLInputElement>(null);
  const [search, setSearch] = useState("");

  const list = useQuery({
    queryKey: ["admin", "media", search],
    queryFn: () => mediaApi.list(search),
  });

  const upload = useMutation({
    mutationFn: (file: File) => mediaApi.upload(file),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "media"] });
      queryClient.invalidateQueries({ queryKey: ["admin", "dashboard"] });
      if (fileInput.current) fileInput.current.value = "";
    },
  });

  const media = list.data?.media ?? [];

  return (
    <div>
      <PageHeader
        title="Media"
        description="Unggah dan kelola gambar. Media yang masih dipakai konten tidak dapat dihapus."
      />

      <section className="admin-card">
        <div className="admin-upload-row">
          <input
            ref={fileInput}
            type="file"
            accept="image/webp,image/jpeg,image/png,image/gif,image/avif"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) upload.mutate(file);
            }}
            disabled={upload.isPending}
          />
          <input
            type="search"
            placeholder="Cari nama file atau alt…"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            style={{
              padding: "9px 11px",
              border: "1px solid var(--border)",
              color: "var(--text)",
              background: "transparent",
              font: "inherit",
              fontSize: 13,
            }}
          />
          {upload.isPending ? <span className="admin-hint">Mengunggah…</span> : null}
        </div>

        <Notice error={upload.error ?? list.error} />

        {list.isLoading ? <LoadingState /> : null}
        {!list.isLoading && media.length === 0 ? <EmptyState>Belum ada media.</EmptyState> : null}

        <div className="admin-image-grid" style={{ marginTop: 16 }}>
          {media.map((item) => (
            <MediaTile key={item.id} media={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
