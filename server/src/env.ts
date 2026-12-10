import path from "node:path";
import dotenv from "dotenv";

dotenv.config({ path: path.resolve(__dirname, "..", ".env") });

function required(name: string, fallback?: string): string {
  const value = process.env[name] ?? fallback;
  if (!value) {
    throw new Error(`Environment variable ${name} is required`);
  }
  return value;
}

export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  isProduction: process.env.NODE_ENV === "production",
  port: Number(process.env.PORT ?? 4000),
  appOrigins: (process.env.APP_ORIGIN ?? "http://localhost:5173")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
  databaseUrl: required("DATABASE_URL", "file:./dev.db"),
  sessionCookie: process.env.SESSION_COOKIE ?? "biodata_session",
  sessionDays: Number(process.env.SESSION_DAYS ?? 7),
  loginRateLimit: Number(process.env.LOGIN_RATE_LIMIT ?? 10),
  adminEmail: process.env.ADMIN_EMAIL ?? "admin@biodata.local",
  adminUsername: process.env.ADMIN_USERNAME ?? "attabiodata",
  adminPassword: process.env.ADMIN_PASSWORD ?? "Admin12345!",
  uploadDir: path.resolve(__dirname, "..", process.env.UPLOAD_DIR ?? "uploads"),
  maxUploadBytes: Number(process.env.MAX_UPLOAD_MB ?? 5) * 1024 * 1024,
};
