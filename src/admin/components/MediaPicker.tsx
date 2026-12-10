import { useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { mediaApi } from "../../lib/api/admin";
import type { MediaItem } from "../../types/admin";
import { Notice } from "./Notice";

export function MediaPicker({
  onSelect,
  selectedIds,
}: {
  onSelect: (media: MediaItem) => void;
  selectedIds: string[];
}) {
  const queryClient = useQueryClient();
  const fileInput = useRef<HTMLInputElement>(null);
  const [search, setSearch] = useState("");

  const mediaQuery = useQuery({
    queryKey: ["admin", "media", search],
    queryFn: () => mediaApi.list(search),
  });

  const upload = useMutation({
    mutationFn: (file: File) => mediaApi.upload(file),
    onSuccess: (result) => {
      queryClient.invalidateQueries({ queryKey: ["admin", "media"] });
      onSelect(result.media);
      if (fileInput.current) fileInput.current.value = "";
    },
  });

  return (
    <div className="admin-media-picker">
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
        {upload.isPending ? <span className="admin-hint">Mengunggah…</span> : null}
      </div>

      <Notice error={upload.error} />

      <details className="admin-library">
        <summary>Pilih dari media library ({mediaQuery.data?.media.length ?? 0})</summary>
        <div className="admin-upload-row" style={{ marginTop: 12 }}>
          <input
            type="search"
            placeholder="Cari media…"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        {mediaQuery.isLoading ? <p className="admin-state">Memuat media…</p> : null}
        {mediaQuery.data && mediaQuery.data.media.length === 0 ? (
          <p className="admin-state">Belum ada media.</p>
        ) : null}
        <div className="admin-image-grid">
          {mediaQuery.data?.media.map((media) => {
            const isSelected = selectedIds.includes(media.id);
            return (
              <button
                key={media.id}
                className="admin-image-option"
                type="button"
                onClick={() => onSelect(media)}
                disabled={isSelected}
                title={media.originalName}
              >
                <img src={media.url} alt={media.alt || media.originalName} loading="lazy" />
                <span>{isSelected ? "Sudah dipakai" : media.originalName}</span>
              </button>
            );
          })}
        </div>
      </details>
    </div>
  );
}
