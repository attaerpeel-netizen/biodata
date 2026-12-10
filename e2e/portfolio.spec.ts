import { expect, test, type Page } from "@playwright/test";
import dotenv from "dotenv";

dotenv.config({ path: "server/.env" });

const adminPassword = process.env.ADMIN_PASSWORD;
if (!adminPassword) {
  throw new Error("ADMIN_PASSWORD wajib diisi di server/.env untuk menjalankan E2E");
}

const ADMIN = {
  identifier: process.env.ADMIN_USERNAME ?? "attabiodata",
  password: adminPassword,
};

const CSRF_HEADERS = { "X-Requested-With": "XMLHttpRequest" };

test.describe.configure({ mode: "serial" });

async function login(page: Page) {
  await page.goto("/admin/login");
  await page.getByLabel("Username atau email").fill(ADMIN.identifier);
  await page.getByLabel("Password").fill(ADMIN.password);
  await page.getByRole("button", { name: "Masuk" }).click();
  await expect(page.getByRole("heading", { name: "Dashboard", level: 1 })).toBeVisible();
}

test("situs publik tampil dengan konten yang sama dari database", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));

  await page.goto("/");
  await expect(
    page.getByRole("heading", { level: 1, name: "Atta Alfarizi" }),
  ).toBeVisible();

  for (const id of ["profile", "about", "skill", "projects", "hobi", "kontak"]) {
    await expect(page.locator(`#${id}`)).toBeAttached();
  }

  await expect(page.locator(".project-row")).toHaveCount(6);
  await expect(page.locator(".skill-list li")).toHaveCount(7);
  await expect(page.locator(".hobby-entry")).toHaveCount(2);
  await expect(page.locator(".site-brand")).toHaveText("Atta Alfarizi");

  const heroLoaded = await page
    .locator(".hero-image img")
    .evaluate((image) => (image as HTMLImageElement).naturalWidth > 0);
  expect(heroLoaded).toBe(true);

  await page.locator(".project-row summary").first().click();
  const projectLoaded = await page
    .locator(".project-gallery img")
    .first()
    .evaluate((image) => (image as HTMLImageElement).naturalWidth > 0);
  expect(projectLoaded).toBe(true);
  await expect(page.locator(".project-row").first()).toHaveAttribute("open", "");

  const hobbyImage = page.locator(".hobby-gallery img").first();
  await hobbyImage.scrollIntoViewIfNeeded();
  await expect
    .poll(() => hobbyImage.evaluate((image) => (image as HTMLImageElement).naturalWidth))
    .toBeGreaterThan(0);

  expect(errors).toEqual([]);
});

test("rute admin terlindungi tanpa sesi", async ({ request }) => {
  const response = await request.get("/api/admin/projects");
  expect(response.status()).toBe(401);
});

test("login admin berhasil dan logout mengakhiri sesi", async ({ page }) => {
  await login(page);
  await expect(page.locator(".admin-topbar")).toContainText("Administrator");

  await page.getByRole("button", { name: "Keluar" }).click();
  await expect(page.getByRole("heading", { name: "Masuk Admin" })).toBeVisible();

  const response = await page.request.get("/api/admin/projects");
  expect(response.status()).toBe(401);
});

test("navigasi sidebar admin berpindah halaman", async ({ page }) => {
  await login(page);

  const routes: [string, string][] = [
    ["Proyek", "/admin/projects"],
    ["Profil", "/admin/profile"],
    ["Skill", "/admin/skills"],
    ["Hobi", "/admin/hobbies"],
    ["Pengalaman", "/admin/experience"],
    ["Pendidikan", "/admin/education"],
    ["Sertifikat", "/admin/certificates"],
    ["Pesan", "/admin/messages"],
    ["Media", "/admin/media"],
    ["Pengaturan", "/admin/settings"],
    ["Dashboard", "/admin/dashboard"],
  ];

  for (const [label, path] of routes) {
    await page.locator(".admin-nav").getByRole("link", { name: label, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`${path}$`));
    await expect(page.locator(".admin-nav-link.is-active")).toHaveText(label);
  }
});

test("semua halaman admin termuat tanpa error", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));

  await login(page);

  const routes: [string, string][] = [
    ["dashboard", "Dashboard"],
    ["projects", "Proyek"],
    ["profile", "Profil"],
    ["skills", "Skill"],
    ["hobbies", "Hobi"],
    ["experience", "Pengalaman"],
    ["education", "Pendidikan"],
    ["certificates", "Sertifikat"],
    ["messages", "Pesan"],
    ["media", "Media"],
    ["settings", "Pengaturan"],
  ];

  for (const [path, title] of routes) {
    await page.goto(`/admin/${path}`);
    await expect(page.getByRole("heading", { name: title, level: 1 })).toBeVisible();
  }

  expect(errors).toEqual([]);
});

test("CRUD proyek: tambah, terbitkan, edit, draft, hapus", async ({ page, request }) => {
  await login(page);
  await page.goto("/admin/projects");
  await expect(page.locator(".admin-table tbody tr")).toHaveCount(6);

  await page.getByRole("button", { name: "+ Tambah proyek" }).click();
  await page.getByLabel("Nama proyek").fill("Proyek E2E");
  await page.getByLabel("Deskripsi", { exact: true }).fill("Dibuat oleh pengujian otomatis.");
  await page.getByLabel("Tech stack").fill("Laravel, MySQL");
  await page.getByLabel("Terbitkan di situs publik").check();

  await page.locator(".admin-library summary").click();
  await page.locator(".admin-image-option").first().click();
  await expect(page.locator(".admin-selected-image")).toHaveCount(1);

  await page.getByRole("button", { name: "Simpan proyek" }).click();
  await expect(page.locator(".admin-modal")).toHaveCount(0);
  await expect(page.locator(".admin-table tbody tr").filter({ hasText: "Proyek E2E" })).toBeVisible();

  await page.goto("/");
  await expect(page.getByText("Proyek E2E")).toBeVisible();
  await expect(page.locator(".project-row")).toHaveCount(7);

  await page.goto("/admin/projects");
  await page
    .locator(".admin-table tbody tr")
    .filter({ hasText: "Proyek E2E" })
    .getByRole("button", { name: "Edit" })
    .click();
  await page.getByLabel("Nama proyek").fill("Proyek E2E Edit");
  await page.getByRole("button", { name: "Simpan proyek" }).click();
  await expect(page.locator(".admin-table tbody tr").filter({ hasText: "Proyek E2E Edit" })).toBeVisible();

  await page.goto("/");
  await expect(page.getByText("Proyek E2E Edit")).toBeVisible();

  await page.goto("/admin/projects");
  await page
    .locator(".admin-table tbody tr")
    .filter({ hasText: "Proyek E2E Edit" })
    .getByRole("button", { name: "Jadikan draft" })
    .click();
  await expect(
    page
      .locator(".admin-table tbody tr")
      .filter({ hasText: "Proyek E2E Edit" })
      .locator(".admin-badge"),
  ).toHaveText("Draft");

  await page.goto("/");
  await expect(page.getByText("Proyek E2E Edit")).toHaveCount(0);
  await expect(page.locator(".project-row")).toHaveCount(6);

  const publicSite = await request.get("/api/public/site");
  const payload = (await publicSite.json()) as { projects: { nama: string }[] };
  expect(payload.projects.some((project) => project.nama === "Proyek E2E Edit")).toBe(false);

  await page.goto("/admin/projects");
  page.once("dialog", (dialog) => dialog.accept());
  await page
    .locator(".admin-table tbody tr")
    .filter({ hasText: "Proyek E2E Edit" })
    .getByRole("button", { name: "Hapus" })
    .click();
  await expect(page.locator(".admin-table tbody tr")).toHaveCount(6);
  await expect(page.getByText("Proyek E2E Edit")).toHaveCount(0);
});

test("upload media, ubah alt, dan hapus", async ({ page }) => {
  await login(page);
  await page.goto("/admin/media");

  const png = Buffer.from(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
    "base64",
  );

  await page.locator('input[type="file"]').setInputFiles({
    name: "e2e-upload.png",
    mimeType: "image/png",
    buffer: png,
  });

  const tile = page.locator(".admin-media-tile").filter({ hasText: "e2e-upload.png" });
  await expect(tile).toBeVisible();

  await tile.getByLabel("Alt untuk e2e-upload.png").fill("Gambar pengujian");
  await tile.getByRole("button", { name: "Simpan alt" }).click();
  await expect(tile.getByLabel("Alt untuk e2e-upload.png")).toHaveValue("Gambar pengujian");

  page.once("dialog", (dialog) => dialog.accept());
  await tile.getByRole("button", { name: "Hapus" }).click();
  await expect(page.locator(".admin-media-tile").filter({ hasText: "e2e-upload.png" })).toHaveCount(0);
});

test("CRUD hobi: tambah, tampil publik, hapus", async ({ page }) => {
  await login(page);
  await page.goto("/admin/hobbies");
  await expect(page.locator(".admin-table tbody tr")).toHaveCount(2);

  await page.getByLabel("Nama hobi").fill("Hobi E2E");
  await page.locator(".admin-library summary").click();
  await page.locator(".admin-image-option").first().click();
  await expect(page.locator(".admin-selected-image")).toHaveCount(1);
  await page.getByRole("button", { name: "Simpan", exact: true }).click();
  await expect(
    page.locator(".admin-table tbody tr").filter({ hasText: "Hobi E2E" }),
  ).toBeVisible();

  await page.goto("/");
  await expect(page.getByText("Hobi E2E")).toBeVisible();
  await expect(page.locator(".hobby-entry")).toHaveCount(3);

  await page.goto("/admin/hobbies");
  page.once("dialog", (dialog) => dialog.accept());
  await page
    .locator(".admin-table tbody tr")
    .filter({ hasText: "Hobi E2E" })
    .getByRole("button", { name: "Hapus" })
    .click();
  await expect(page.locator(".admin-table tbody tr")).toHaveCount(2);
});

test("profil tersimpan permanen di database", async ({ page }) => {
  await login(page);
  await page.goto("/admin/profile");

  const motto = page.getByLabel("Motto");
  const original = await motto.inputValue();

  await motto.fill("Motto sementara untuk pengujian");
  await page.getByRole("button", { name: "Simpan profil" }).click();
  await expect(page.getByText("Profil berhasil disimpan.")).toBeVisible();

  await page.reload();
  await expect(page.getByLabel("Motto")).toHaveValue("Motto sementara untuk pengujian");

  await page.getByLabel("Motto").fill(original);
  await page.getByRole("button", { name: "Simpan profil" }).click();
  await expect(page.getByText("Profil berhasil disimpan.")).toBeVisible();
});

test("pesan kontak masuk dan dapat dikelola", async ({ page, request }) => {
  const created = await request.post("/api/public/messages", {
    headers: CSRF_HEADERS,
    data: {
      nama: "Pengunjung E2E",
      email: "pengunjung@example.com",
      subjek: "Halo dari pengujian",
      pesan: "Pesan otomatis untuk memverifikasi kotak masuk admin.",
    },
  });
  expect(created.status()).toBe(201);

  await login(page);
  await page.goto("/admin/messages");
  const message = page.locator(".admin-message").filter({ hasText: "Halo dari pengujian" });
  await expect(message).toBeVisible();

  await message.getByRole("button", { name: "Tandai dibaca" }).click();
  await expect(message).not.toHaveClass(/is-unread/);

  page.once("dialog", (dialog) => dialog.accept());
  await message.getByRole("button", { name: "Hapus" }).click();
  await expect(message).toHaveCount(0);
});

test("validasi server menolak data proyek tidak valid", async ({ page }) => {
  await login(page);
  const response = await page.request.post("/api/admin/projects", {
    headers: CSRF_HEADERS,
    data: { nama: "", deskripsi: "", techStack: [], published: false, images: [] },
  });
  expect(response.status()).toBe(422);
  const payload = (await response.json()) as { error: { code: string; fields?: Record<string, string> } };
  expect(payload.error.code).toBe("VALIDATION_ERROR");
  expect(payload.error.fields?.nama).toBeTruthy();
});

test("dashboard admin responsif di layar kecil", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await login(page);
  await page.goto("/admin/projects");
  await expect(page.getByRole("heading", { name: "Proyek", level: 1 })).toBeVisible();

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflow).toBeLessThanOrEqual(1);

  await page.screenshot({ path: "test-results/admin-mobile.png", fullPage: true });
});

async function scrollThrough(page: Page) {
  await page.evaluate(async () => {
    await new Promise<void>((resolve) => {
      let position = 0;
      const timer = window.setInterval(() => {
        window.scrollBy(0, 400);
        position += 400;
        if (position >= document.body.scrollHeight) {
          window.clearInterval(timer);
          resolve();
        }
      }, 60);
    });
  });
  await page.waitForTimeout(500);
  await page.evaluate(() => window.scrollTo(0, 0));
}

test("screenshot visual situs publik", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: "Atta Alfarizi" })).toBeVisible();
  await scrollThrough(page);
  await page.screenshot({ path: "test-results/public-desktop.png", fullPage: true });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  await expect(page.getByRole("heading", { level: 1, name: "Atta Alfarizi" })).toBeVisible();
  await scrollThrough(page);
  await page.screenshot({ path: "test-results/public-mobile.png", fullPage: true });
});
