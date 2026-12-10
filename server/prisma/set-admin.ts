import { env } from "../src/env";
import { prisma } from "../src/db";
import { hashPassword } from "../src/lib/security";

/**
 * Menyetel akun admin dari environment:
 *   ADMIN_EMAIL, ADMIN_USERNAME, ADMIN_PASSWORD
 *
 * Berguna untuk mengganti kredensial tanpa menghapus konten.
 * Semua sesi lama dihapus agar admin lama tidak tetap login.
 */
async function main() {
  if (env.adminPassword.length < 8) {
    throw new Error("ADMIN_PASSWORD wajib diisi (minimal 8 karakter) di server/.env");
  }
  const passwordHash = await hashPassword(env.adminPassword);

  const existing = await prisma.adminUser.findFirst({
    where: { OR: [{ email: env.adminEmail }, { username: env.adminUsername }] },
  });

  if (existing) {
    await prisma.adminUser.update({
      where: { id: existing.id },
      data: {
        email: env.adminEmail,
        username: env.adminUsername,
        passwordHash,
        isActive: true,
      },
    });
    console.log(`Admin diperbarui: ${env.adminUsername} (${env.adminEmail})`);
  } else {
    await prisma.adminUser.create({
      data: {
        email: env.adminEmail,
        username: env.adminUsername,
        passwordHash,
        name: "Administrator",
        role: "ADMIN",
      },
    });
    console.log(`Admin dibuat: ${env.adminUsername} (${env.adminEmail})`);
  }

  const { count } = await prisma.session.deleteMany();
  console.log(`Sesi lama dihapus: ${count}`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
