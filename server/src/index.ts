import { createApp } from "./app";
import { env } from "./env";
import { prisma } from "./db";

const app = createApp();

const server = app.listen(env.port, () => {
  console.log(`Biodata CMS API berjalan di http://localhost:${env.port}`);
});

async function shutdown(signal: string) {
  console.log(`Menerima ${signal}, menutup server...`);
  server.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
}

process.on("SIGINT", () => void shutdown("SIGINT"));
process.on("SIGTERM", () => void shutdown("SIGTERM"));
