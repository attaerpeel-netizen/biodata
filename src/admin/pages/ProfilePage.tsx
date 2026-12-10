import { useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { profileApi } from "../../lib/api/admin";
import type { AdminProfile, ProfileInput } from "../../types/admin";
import { MediaPicker } from "../components/MediaPicker";
import { Notice } from "../components/Notice";
import { fieldError } from "../components/formErrors";
import { Field, LoadingState, PageHeader } from "../components/ui";

const EMPTY_PROFILE: ProfileInput = {
  nama: "",
  namaDepan: "",
  namaBelakang: "",
  sekolah: "",
  alamat: "",
  tempatLahir: "",
  tanggalLahir: "",
  email: "",
  githubUsername: "",
  githubUrl: "",
  instagramUsername: "",
  instagramUrl: "",
  labelProfil: "",
  peranUtama: "",
  peranSorot: "",
  peranAkhir: "",
  deskripsi: "",
  motto: "",
  about: "",
  fotoMediaId: null,
};

function toInput(profile: AdminProfile | null): ProfileInput {
  if (!profile) return EMPTY_PROFILE;
  return {
    nama: profile.nama,
    namaDepan: profile.namaDepan,
    namaBelakang: profile.namaBelakang,
    sekolah: profile.sekolah,
    alamat: profile.alamat,
    tempatLahir: profile.tempatLahir,
    tanggalLahir: profile.tanggalLahir,
    email: profile.email,
    githubUsername: profile.githubUsername,
    githubUrl: profile.githubUrl,
    instagramUsername: profile.instagramUsername,
    instagramUrl: profile.instagramUrl,
    labelProfil: profile.labelProfil,
    peranUtama: profile.peranUtama,
    peranSorot: profile.peranSorot,
    peranAkhir: profile.peranAkhir,
    deskripsi: profile.deskripsi,
    motto: profile.motto,
    about: profile.about,
    fotoMediaId: profile.fotoMediaId,
  };
}

function ProfileForm({
  profile,
  fotoUrl,
}: {
  profile: AdminProfile | null;
  fotoUrl: string | null;
}) {
  const queryClient = useQueryClient();
  const [form, setForm] = useState<ProfileInput>(() => toInput(profile));
  const [photoPreview, setPhotoPreview] = useState<string | null>(fotoUrl);
  const [saved, setSaved] = useState(false);
  const [showPicker, setShowPicker] = useState(false);

  const save = useMutation({
    mutationFn: (input: ProfileInput) => profileApi.update(input),
    onSuccess: (result) => {
      queryClient.setQueryData(["admin", "profile"], result);
      setSaved(true);
      setShowPicker(false);
    },
  });

  function update<K extends keyof ProfileInput>(key: K, value: ProfileInput[K]) {
    setForm((previous) => ({ ...previous, [key]: value }));
    setSaved(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    save.mutate(form);
  }

  return (
    <form className="admin-form" onSubmit={handleSubmit}>
      <section className="admin-card">
        <div className="admin-card-header">
          <div>
            <h2>Foto profil</h2>
            <p className="admin-hint">Gunakan gambar WebP/JPEG/PNG. Maksimal 5 MB.</p>
          </div>
          <button
            className="admin-button is-small"
            type="button"
            onClick={() => setShowPicker((value) => !value)}
          >
            {showPicker ? "Tutup pemilih" : "Ganti foto"}
          </button>
        </div>

        {showPicker ? (
          <MediaPicker
            selectedIds={form.fotoMediaId ? [form.fotoMediaId] : []}
            onSelect={(media) => {
              update("fotoMediaId", media.id);
              setPhotoPreview(media.url);
            }}
          />
        ) : null}

        {photoPreview ? (
          <img
            src={photoPreview}
            alt="Pratinjau foto profil"
            style={{ width: 140, height: 180, objectFit: "cover", marginTop: 12 }}
          />
        ) : (
          <p className="admin-hint">Belum ada foto.</p>
        )}

        {form.fotoMediaId ? (
          <button
            className="admin-button is-small is-danger"
            type="button"
            onClick={() => {
              update("fotoMediaId", null);
              setPhotoPreview(null);
            }}
          >
            Hapus foto dari profil
          </button>
        ) : null}
      </section>

      <section className="admin-card">
        <div className="admin-card-header">
          <div>
            <h2>Identitas</h2>
            <p className="admin-hint">Data ini tampil pada bagian hero situs publik.</p>
          </div>
        </div>

        <div className="admin-form-grid">
          <Field label="Nama lengkap" htmlFor="profile-nama" error={fieldError(save.error, "nama")}>
            <input
              id="profile-nama"
              value={form.nama}
              onChange={(event) => update("nama", event.target.value)}
              required
            />
          </Field>
          <Field label="Label profil" htmlFor="profile-label">
            <input
              id="profile-label"
              value={form.labelProfil}
              onChange={(event) => update("labelProfil", event.target.value)}
            />
          </Field>
          <Field label="Nama depan (huruf besar)" htmlFor="profile-depan">
            <input
              id="profile-depan"
              value={form.namaDepan}
              onChange={(event) => update("namaDepan", event.target.value)}
            />
          </Field>
          <Field label="Nama belakang (huruf besar)" htmlFor="profile-belakang">
            <input
              id="profile-belakang"
              value={form.namaBelakang}
              onChange={(event) => update("namaBelakang", event.target.value)}
            />
          </Field>
          <Field label="Sekolah" htmlFor="profile-sekolah">
            <input
              id="profile-sekolah"
              value={form.sekolah}
              onChange={(event) => update("sekolah", event.target.value)}
            />
          </Field>
          <Field label="Alamat" htmlFor="profile-alamat">
            <input
              id="profile-alamat"
              value={form.alamat}
              onChange={(event) => update("alamat", event.target.value)}
            />
          </Field>
          <Field label="Tempat lahir" htmlFor="profile-tempat">
            <input
              id="profile-tempat"
              value={form.tempatLahir}
              onChange={(event) => update("tempatLahir", event.target.value)}
            />
          </Field>
          <Field label="Tanggal lahir" htmlFor="profile-tanggal" hint="Ditampilkan apa adanya, contoh: 09 April 2010.">
            <input
              id="profile-tanggal"
              value={form.tanggalLahir}
              onChange={(event) => update("tanggalLahir", event.target.value)}
            />
          </Field>
        </div>
      </section>

      <section className="admin-card">
        <div className="admin-card-header">
          <h2>Peran & narasi</h2>
        </div>
        <div className="admin-form-grid">
          <Field label="Peran utama" htmlFor="profile-peran-utama">
            <input
              id="profile-peran-utama"
              value={form.peranUtama}
              onChange={(event) => update("peranUtama", event.target.value)}
            />
          </Field>
          <Field label="Peran sorot" htmlFor="profile-peran-sorot">
            <input
              id="profile-peran-sorot"
              value={form.peranSorot}
              onChange={(event) => update("peranSorot", event.target.value)}
            />
          </Field>
          <Field label="Peran akhir" htmlFor="profile-peran-akhir">
            <input
              id="profile-peran-akhir"
              value={form.peranAkhir}
              onChange={(event) => update("peranAkhir", event.target.value)}
            />
          </Field>
          <Field label="Motto" htmlFor="profile-motto">
            <input
              id="profile-motto"
              value={form.motto}
              onChange={(event) => update("motto", event.target.value)}
            />
          </Field>
          <div className="is-full">
            <Field label="Deskripsi hero" htmlFor="profile-deskripsi">
              <textarea
                id="profile-deskripsi"
                value={form.deskripsi}
                onChange={(event) => update("deskripsi", event.target.value)}
              />
            </Field>
          </div>
          <div className="is-full">
            <Field label="Tentang saya" htmlFor="profile-about" hint="Tampil pada bagian Tentang Saya.">
              <textarea
                id="profile-about"
                value={form.about}
                onChange={(event) => update("about", event.target.value)}
              />
            </Field>
          </div>
        </div>
      </section>

      <section className="admin-card">
        <div className="admin-card-header">
          <div>
            <h2>Kontak & sosial</h2>
            <p className="admin-hint">Email dan tautan sosial tampil pada bagian Kontak.</p>
          </div>
        </div>
        <div className="admin-form-grid">
          <Field label="Email" htmlFor="profile-email" error={fieldError(save.error, "email")}>
            <input
              id="profile-email"
              type="email"
              value={form.email}
              onChange={(event) => update("email", event.target.value)}
              required
            />
          </Field>
          <Field label="Username GitHub" htmlFor="profile-github-user">
            <input
              id="profile-github-user"
              value={form.githubUsername}
              onChange={(event) => update("githubUsername", event.target.value)}
            />
          </Field>
          <Field label="URL GitHub" htmlFor="profile-github-url">
            <input
              id="profile-github-url"
              value={form.githubUrl}
              onChange={(event) => update("githubUrl", event.target.value)}
            />
          </Field>
          <Field label="Username Instagram" htmlFor="profile-ig-user">
            <input
              id="profile-ig-user"
              value={form.instagramUsername}
              onChange={(event) => update("instagramUsername", event.target.value)}
            />
          </Field>
          <Field label="URL Instagram" htmlFor="profile-ig-url">
            <input
              id="profile-ig-url"
              value={form.instagramUrl}
              onChange={(event) => update("instagramUrl", event.target.value)}
            />
          </Field>
        </div>
      </section>

      <Notice error={save.error} success={saved ? "Profil berhasil disimpan." : null} />

      <div className="admin-page-actions">
        <button className="admin-button is-primary" type="submit" disabled={save.isPending}>
          {save.isPending ? "Menyimpan…" : "Simpan profil"}
        </button>
      </div>
    </form>
  );
}

export default function ProfilePage() {
  const profileQuery = useQuery({
    queryKey: ["admin", "profile"],
    queryFn: profileApi.get,
  });

  return (
    <div>
      <PageHeader
        title="Profil"
        description="Semua perubahan di sini tampil di bagian hero, Tentang Saya, dan Kontak pada situs publik."
      />

      {profileQuery.isLoading ? <LoadingState /> : null}
      {profileQuery.error ? <Notice error={profileQuery.error} /> : null}
      {profileQuery.data ? (
        <ProfileForm profile={profileQuery.data.profile} fotoUrl={profileQuery.data.profile?.fotoUrl ?? null} />
      ) : null}
    </div>
  );
}
