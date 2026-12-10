import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const serverDir = process.cwd();
const prismaDir = path.join(serverDir, "prisma");
const testDatabase = "file:./test.db";

const prismaCli = path.join(serverDir, "node_modules", "prisma", "build", "index.js");
const tsxCli = path.join(serverDir, "node_modules", "tsx", "dist", "cli.mjs");

function removeTestArtifacts() {
  for (const name of ["test.db", "test.db-journal", "test.db-wal", "test.db-shm"]) {
    fs.rmSync(path.join(prismaDir, name), { force: true });
  }
  fs.rmSync(path.join(serverDir, "test-uploads"), { recursive: true, force: true });
}

function run(script: string, args: string[]) {
  execFileSync(process.execPath, [script, ...args], {
    cwd: serverDir,
    env: {
      ...process.env,
      NODE_ENV: "test",
      DATABASE_URL: testDatabase,
      UPLOAD_DIR: "test-uploads",
      LOGIN_RATE_LIMIT: "1000",
      ADMIN_EMAIL: "admin@biodata.local",
      ADMIN_USERNAME: "attabiodata",
      ADMIN_PASSWORD: "atta12345",
    },
    stdio: "inherit",
  });
}

export default function setup() {
  removeTestArtifacts();

  run(prismaCli, ["migrate", "deploy"]);
  run(tsxCli, ["test/seed-test-db.ts"]);

  return () => {
    removeTestArtifacts();
  };
}
