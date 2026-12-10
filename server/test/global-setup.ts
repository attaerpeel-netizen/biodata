import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import dotenv from "dotenv";

const require = createRequire(import.meta.url);
const serverDir = process.cwd();
dotenv.config({ path: path.join(serverDir, ".env") });

const prismaCli = require.resolve("prisma/build/index.js");
const tsxCli = path.join(
  path.dirname(require.resolve("tsx/package.json")),
  "dist",
  "cli.mjs",
);

const testDatabaseUrl = process.env.TEST_DATABASE_URL;
const adminPassword = process.env.ADMIN_PASSWORD;

function run(
  script: string,
  args: string[],
  env: NodeJS.ProcessEnv = {},
  input?: string,
) {
  execFileSync(process.execPath, [script, ...args], {
    cwd: serverDir,
    env: {
      ...process.env,
      NODE_ENV: "test",
      UPLOAD_DIR: "test-uploads",
      LOGIN_RATE_LIMIT: "1000",
      ADMIN_EMAIL: "admin@biodata.local",
      ADMIN_USERNAME: "attabiodata",
      ADMIN_PASSWORD: process.env.ADMIN_PASSWORD,
      ...env,
    },
    stdio: input ? ["pipe", "inherit", "inherit"] : "inherit",
    input,
  });
}

export default function setup() {
  if (!testDatabaseUrl) {
    throw new Error(
      "TEST_DATABASE_URL wajib diisi di server/.env (PostgreSQL dengan ?schema=test).",
    );
  }
  if (!adminPassword) {
    throw new Error("ADMIN_PASSWORD wajib diisi di server/.env.");
  }

  fs.rmSync(path.join(serverDir, "test-uploads"), { recursive: true, force: true });

  const schema = new URL(testDatabaseUrl).searchParams.get("schema") ?? "public";
  if (schema === "public") {
    throw new Error("TEST_DATABASE_URL harus memakai schema terpisah, misalnya ?schema=test");
  }

  const adminUrl = new URL(testDatabaseUrl);
  adminUrl.searchParams.delete("schema");

  run(
    prismaCli,
    ["db", "execute", "--url", adminUrl.toString(), "--stdin"],
    undefined,
    `CREATE SCHEMA IF NOT EXISTS "${schema}";`,
  );

  run(prismaCli, ["migrate", "reset", "--force", "--skip-seed"], {
    DATABASE_URL: testDatabaseUrl,
  });
  run(tsxCli, ["test/seed-test-db.ts"], { DATABASE_URL: testDatabaseUrl });

  return () => {
    fs.rmSync(path.join(serverDir, "test-uploads"), { recursive: true, force: true });
  };
}
