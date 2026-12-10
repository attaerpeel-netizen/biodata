import request from "supertest";
import { afterAll, describe, expect, it } from "vitest";
import { createApp } from "../src/app";
import { prisma } from "../src/db";

const app = createApp();
const CSRF = { "X-Requested-With": "XMLHttpRequest" };
const CREDENTIALS = {
  identifier: process.env.ADMIN_USERNAME ?? "attabiodata",
  password: process.env.ADMIN_PASSWORD ?? "",
};

type Json = Record<string, unknown>;

async function loginAgent() {
  const agent = request.agent(app);
  const response = await agent.post("/api/auth/login").set(CSRF).send(CREDENTIALS);
  expect(response.status).toBe(200);
  return agent;
}

async function mediaIdByFilename(agent: request.Agent, filename: string): Promise<string> {
  const response = await agent.get("/api/admin/media").expect(200);
  const body = response.body as { media: { id: string; filename: string }[] };
  const media = body.media.find((item) => item.filename === filename);
  expect(media).toBeTruthy();
  return media!.id;
}

async function publicSite() {
  const response = await request(app).get("/api/public/site").expect(200);
  return response.body as {
    initialized: boolean;
    settings: Json;
    projects: { nama: string; published: boolean }[];
    skills: { nama: string }[];
    hobbies: { nama: string; gambar: { url: string; alt: string; width: number; height: number }[] }[];
  };
}

const tinyPng = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
  "base64",
);

afterAll(async () => {
  await prisma.$disconnect();
});

describe("health & public API", () => {
  it("melaporkan status database", async () => {
    const response = await request(app).get("/api/health").expect(200);
    expect(response.body).toEqual({ status: "ok", database: "up" });
  });

  it("mengirim hanya proyek terbit beserta hobi dan pengaturan", async () => {
    const site = await publicSite();
    expect(site.initialized).toBe(true);
    expect(site.settings.siteTitle).toBe("Atta Alfarizi — Portofolio");

    const names = site.projects.map((project) => project.nama);
    expect(names).toContain("Proyek Publik");
    expect(names).not.toContain("Proyek Draft");
    expect(site.projects.every((project) => project.published)).toBe(true);

    expect(site.skills.length).toBe(3);
    const hobby = site.hobbies.find((item) => item.nama === "Nonton Konser");
    expect(hobby?.gambar[0]).toMatchObject({
      url: "/uploads/fixture-hobby.webp",
      alt: "Gambar hobi",
      width: 800,
      height: 1200,
    });
  });

  it("menolak akses admin tanpa sesi", async () => {
    const response = await request(app).get("/api/admin/projects").expect(401);
    expect((response.body as Json).error).toMatchObject({ code: "UNAUTHORIZED" });
  });

  it("menolak permintaan tulis tanpa header keamanan", async () => {
    const agent = await loginAgent();
    const response = await agent.post("/api/admin/projects").send({ nama: "Tanpa CSRF" });
    expect(response.status).toBe(403);
    expect((response.body as Json).error).toMatchObject({ code: "CSRF_REJECTED" });
  });
});

describe("autentikasi", () => {
  it("menolak kredensial salah", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .set(CSRF)
      .send({ identifier: CREDENTIALS.identifier, password: "salah-sekali" })
      .expect(401);
    expect((response.body as Json).error).toMatchObject({ code: "INVALID_CREDENTIALS" });
  });

  it("bisa login memakai email maupun username", async () => {
    const viaEmail = await request(app)
      .post("/api/auth/login")
      .set(CSRF)
      .send({ identifier: "admin@biodata.local", password: CREDENTIALS.password })
      .expect(200);
    expect((viaEmail.body as { admin: Json }).admin).toMatchObject({ role: "ADMIN" });

    const viaUsername = await request(app)
      .post("/api/auth/login")
      .set(CSRF)
      .send(CREDENTIALS)
      .expect(200);
    expect((viaUsername.body as { admin: Json }).admin).toMatchObject({ role: "ADMIN" });
  });

  it("login, membaca sesi, lalu logout", async () => {
    const agent = await loginAgent();

    const me = await agent.get("/api/auth/me").expect(200);
    expect((me.body as { admin: Json }).admin).toMatchObject({
      email: "admin@biodata.local",
      role: "ADMIN",
    });

    await agent.post("/api/auth/logout").set(CSRF).expect(204);
    await agent.get("/api/auth/me").expect(401);
  });

  it("menyimpan pengaturan yang diperbarui", async () => {
    const agent = await loginAgent();
    const updated = await agent
      .put("/api/admin/settings")
      .set(CSRF)
      .send({ siteTitle: "Judul Uji", metaDescription: "Deskripsi uji", themeColor: "#112233" })
      .expect(200);
    expect((updated.body as { settings: Json }).settings).toMatchObject({
      siteTitle: "Judul Uji",
      themeColor: "#112233",
    });

    const invalid = await agent
      .put("/api/admin/settings")
      .set(CSRF)
      .send({ siteTitle: "Judul Uji", metaDescription: "", themeColor: "biru" })
      .expect(422);
    expect((invalid.body as Json).error).toMatchObject({ code: "VALIDATION_ERROR" });

    await agent
      .put("/api/admin/settings")
      .set(CSRF)
      .send({
        siteTitle: "Atta Alfarizi — Portofolio",
        metaDescription: "Portofolio Atta Alfarizi, pelajar dan web developer.",
        themeColor: "#0b0b0d",
      })
      .expect(200);
  });
});

describe("CRUD proyek", () => {
  it("membuat, menerbitkan, memperbarui, dan menghapus proyek", async () => {
    const agent = await loginAgent();
    const mediaId = await mediaIdByFilename(agent, "fixture-project.webp");

    const created = await agent
      .post("/api/admin/projects")
      .set(CSRF)
      .send({
        nama: "Proyek Uji API",
        slug: "",
        deskripsi: "Dibuat oleh pengujian.",
        techStack: ["Laravel", "SQLite"],
        demoUrl: "",
        githubUrl: "",
        published: true,
        sortOrder: 99,
        images: [{ mediaId, alt: "Tangkapan uji" }],
      })
      .expect(201);

    const project = (created.body as { project: { id: string; slug: string } }).project;
    expect(project.slug).toBe("proyek-uji-api");

    const siteAfterCreate = await publicSite();
    expect(siteAfterCreate.projects.map((item) => item.nama)).toContain("Proyek Uji API");

    await agent
      .patch(`/api/admin/projects/${project.id}/publish`)
      .set(CSRF)
      .send({ published: false })
      .expect(200);

    const siteAfterUnpublish = await publicSite();
    expect(siteAfterUnpublish.projects.map((item) => item.nama)).not.toContain("Proyek Uji API");

    const updated = await agent
      .put(`/api/admin/projects/${project.id}`)
      .set(CSRF)
      .send({
        nama: "Proyek Uji API Edit",
        slug: "",
        deskripsi: "Sudah diperbarui.",
        techStack: ["React"],
        demoUrl: "https://example.com",
        githubUrl: "",
        published: true,
        sortOrder: 99,
        images: [],
      })
      .expect(200);
    expect((updated.body as { project: Json }).project).toMatchObject({
      nama: "Proyek Uji API Edit",
      slug: "proyek-uji-api-edit",
      techStack: ["React"],
    });

    await agent.delete(`/api/admin/projects/${project.id}`).set(CSRF).expect(204);
    await agent.delete(`/api/admin/projects/${project.id}`).set(CSRF).expect(404);
  });

  it("menolak proyek tanpa nama dengan detail field", async () => {
    const agent = await loginAgent();
    const response = await agent
      .post("/api/admin/projects")
      .set(CSRF)
      .send({ nama: "  ", techStack: [], published: false, images: [] })
      .expect(422);
    const error = (response.body as { error: { code: string; fields: Json } }).error;
    expect(error.code).toBe("VALIDATION_ERROR");
    expect(error.fields.nama).toBeTruthy();
  });

  it("menolak media yang tidak ada", async () => {
    const agent = await loginAgent();
    const response = await agent
      .post("/api/admin/projects")
      .set(CSRF)
      .send({ nama: "Media Hilang", published: false, images: [{ mediaId: "tidak-ada" }] })
      .expect(422);
    expect((response.body as Json).error).toMatchObject({ code: "INVALID_MEDIA" });
  });
});

describe("profil, skill, pengalaman, pendidikan, sertifikat", () => {
  it("memperbarui profil dan membacanya kembali", async () => {
    const agent = await loginAgent();
    const current = await agent.get("/api/admin/profile").expect(200);
    const profile = (current.body as { profile: Json }).profile;

    await agent
      .put("/api/admin/profile")
      .set(CSRF)
      .send({ ...profile, motto: "Motto baru dari pengujian." })
      .expect(200);

    const refreshed = await agent.get("/api/admin/profile").expect(200);
    expect((refreshed.body as { profile: Json }).profile).toMatchObject({
      motto: "Motto baru dari pengujian.",
    });

    await agent.put("/api/admin/profile").set(CSRF).send(profile).expect(200);
  });

  it("mengelola skill", async () => {
    const agent = await loginAgent();
    const created = await agent
      .post("/api/admin/skills")
      .set(CSRF)
      .send({ nama: "TypeScript", sortOrder: 10, published: true })
      .expect(201);
    const skill = (created.body as { skill: { id: string } }).skill;

    await agent
      .put(`/api/admin/skills/${skill.id}`)
      .set(CSRF)
      .send({ nama: "TypeScript Lanjutan", sortOrder: 10, published: false })
      .expect(200);

    const list = await agent.get("/api/admin/skills").expect(200);
    const skills = (list.body as { skills: { id: string; nama: string; published: boolean }[] })
      .skills;
    expect(skills.find((item) => item.id === skill.id)).toMatchObject({
      nama: "TypeScript Lanjutan",
      published: false,
    });

    await agent.delete(`/api/admin/skills/${skill.id}`).set(CSRF).expect(204);
  });

  it("mengelola pengalaman dan pendidikan", async () => {
    const agent = await loginAgent();

    const experience = await agent
      .post("/api/admin/experience")
      .set(CSRF)
      .send({
        posisi: "Anggota",
        organisasi: "Komunitas Web",
        lokasi: "Blitar",
        mulai: "2025",
        selesai: "",
        deskripsi: "Belajar bersama.",
        sortOrder: 5,
        published: true,
      })
      .expect(201);
    const experienceId = (experience.body as { experience: { id: string } }).experience.id;
    await agent.delete(`/api/admin/experience/${experienceId}`).set(CSRF).expect(204);

    const education = await agent
      .post("/api/admin/education")
      .set(CSRF)
      .send({
        institusi: "SMK PGRI Wlingi",
        jurusan: "RPL",
        mulai: "2023",
        selesai: "2026",
        deskripsi: "",
        sortOrder: 5,
        published: true,
      })
      .expect(201);
    const educationId = (education.body as { education: { id: string } }).education.id;
    await agent.delete(`/api/admin/education/${educationId}`).set(CSRF).expect(204);
  });

  it("mengelola sertifikat dengan media", async () => {
    const agent = await loginAgent();
    const mediaId = await mediaIdByFilename(agent, "fixture-cert.webp");

    const created = await agent
      .post("/api/admin/certificates")
      .set(CSRF)
      .send({
        nama: "Sertifikat Uji",
        penerbit: "Pengujian",
        tanggal: "2026-01-01",
        credentialUrl: "https://example.com/kredensial",
        mediaId,
        sortOrder: 3,
        published: true,
      })
      .expect(201);
    const certificate = (created.body as { certificate: { id: string; mediaUrl: string } })
      .certificate;
    expect(certificate.mediaUrl).toBe("/uploads/fixture-cert.webp");

    const list = await agent.get("/api/admin/certificates").expect(200);
    expect(
      (list.body as { certificates: { nama: string }[] }).certificates.map((item) => item.nama),
    ).toContain("Sertifikat Uji");

    await agent.delete(`/api/admin/certificates/${certificate.id}`).set(CSRF).expect(204);
  });
});

describe("CRUD hobi", () => {
  it("membuat hobi bergambar, tampil publik, lalu dihapus", async () => {
    const agent = await loginAgent();
    const mediaId = await mediaIdByFilename(agent, "fixture-hobby.webp");

    const created = await agent
      .post("/api/admin/hobbies")
      .set(CSRF)
      .send({
        nama: "Membaca Buku",
        sortOrder: 4,
        published: true,
        images: [{ mediaId }],
      })
      .expect(201);
    const hobby = (created.body as { hobby: { id: string; images: { url: string }[] } }).hobby;
    expect(hobby.images[0].url).toBe("/uploads/fixture-hobby.webp");

    const site = await publicSite();
    expect(site.hobbies.map((item) => item.nama)).toContain("Membaca Buku");

    await agent
      .put(`/api/admin/hobbies/${hobby.id}`)
      .set(CSRF)
      .send({ nama: "Membaca Buku Teknologi", sortOrder: 4, published: false, images: [] })
      .expect(200);

    const siteAfterUnpublish = await publicSite();
    expect(siteAfterUnpublish.hobbies.map((item) => item.nama)).not.toContain(
      "Membaca Buku Teknologi",
    );

    await agent.delete(`/api/admin/hobbies/${hobby.id}`).set(CSRF).expect(204);
  });
});

describe("pesan kontak", () => {
  it("menerima pesan publik lalu mengelolanya di admin", async () => {
    const created = await request(app)
      .post("/api/public/messages")
      .set(CSRF)
      .send({
        nama: "Pengunjung Uji",
        email: "pengunjung@example.com",
        subjek: "Halo",
        pesan: "Pesan pengujian integrasi API.",
      })
      .expect(201);

    const agent = await loginAgent();
    const list = await agent.get("/api/admin/messages").expect(200);
    const body = list.body as {
      messages: { id: string; subjek: string; isRead: boolean }[];
      unread: number;
    };
    const message = body.messages.find((item) => item.subjek === "Halo");
    expect(message).toBeTruthy();
    expect(body.unread).toBeGreaterThan(0);

    await agent.patch(`/api/admin/messages/${message!.id}/read`).set(CSRF).expect(200);
    const listAfter = await agent.get("/api/admin/messages").expect(200);
    expect(
      (listAfter.body as { messages: { id: string; isRead: boolean }[] }).messages.find(
        (item) => item.id === message!.id,
      )?.isRead,
    ).toBe(true);

    await agent.delete(`/api/admin/messages/${message!.id}`).set(CSRF).expect(204);
    expect(created.body).toHaveProperty("id");
  });

  it("menolak pesan terlalu pendek", async () => {
    const response = await request(app)
      .post("/api/public/messages")
      .set(CSRF)
      .send({ nama: "A", email: "bukan-email", pesan: "pendek" })
      .expect(422);
    const fields = (response.body as { error: { fields: Json } }).error.fields;
    expect(fields.email).toBeTruthy();
    expect(fields.pesan).toBeTruthy();
  });
});

describe("media", () => {
  it("mengunggah, mengubah alt, dan menghapus media", async () => {
    const agent = await loginAgent();

    const uploaded = await agent
      .post("/api/admin/media")
      .set(CSRF)
      .field("alt", "Gambar unggahan uji")
      .attach("file", tinyPng, { filename: "uji.png", contentType: "image/png" })
      .expect(201);
    const media = (uploaded.body as { media: { id: string; url: string; alt: string } }).media;
    expect(media.url.startsWith("/uploads/")).toBe(true);
    expect(media.alt).toBe("Gambar unggahan uji");

    const patched = await agent
      .patch(`/api/admin/media/${media.id}`)
      .set(CSRF)
      .send({ alt: "Alt baru" })
      .expect(200);
    expect((patched.body as { media: { alt: string } }).media.alt).toBe("Alt baru");

    await agent.delete(`/api/admin/media/${media.id}`).set(CSRF).expect(204);
  });

  it("menolak file yang bukan gambar", async () => {
    const agent = await loginAgent();
    const response = await agent
      .post("/api/admin/media")
      .set(CSRF)
      .attach("file", Buffer.from("bukan gambar"), {
        filename: "catatan.txt",
        contentType: "text/plain",
      })
      .expect(415);
    expect((response.body as Json).error).toMatchObject({ code: "UNSUPPORTED_MEDIA" });
  });

  it("menolak menghapus media yang masih dipakai", async () => {
    const agent = await loginAgent();
    const mediaId = await mediaIdByFilename(agent, "fixture-project.webp");
    const response = await agent.delete(`/api/admin/media/${mediaId}`).set(CSRF).expect(409);
    expect((response.body as Json).error).toMatchObject({ code: "MEDIA_IN_USE" });
  });
});
