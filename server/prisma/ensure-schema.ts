import { PrismaClient } from "@prisma/client";

/**
 * Prisma migrate tidak membuat schema PostgreSQL kustom secara otomatis.
 * Skrip ini memastikan schema pada DATABASE_URL sudah ada sebelum migrasi.
 */
async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL belum diisi");

  const parsed = new URL(url);
  const schema = parsed.searchParams.get("schema");
  if (!schema || schema === "public") return;
  if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(schema)) {
    throw new Error(`Nama schema tidak valid: ${schema}`);
  }

  parsed.searchParams.delete("schema");
  const prisma = new PrismaClient({ datasources: { db: { url: parsed.toString() } } });
  try {
    await prisma.$executeRawUnsafe(`CREATE SCHEMA IF NOT EXISTS "${schema}"`);
    console.log(`Schema "${schema}" siap.`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
