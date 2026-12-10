import "dotenv/config";

const testDatabaseUrl = process.env.TEST_DATABASE_URL;
const adminPassword = process.env.ADMIN_PASSWORD;
if (!testDatabaseUrl) {
  throw new Error("TEST_DATABASE_URL wajib diisi di server/.env");
}
if (!adminPassword) {
  throw new Error("ADMIN_PASSWORD wajib diisi di server/.env");
}

process.env.NODE_ENV = "test";
process.env.DATABASE_URL = testDatabaseUrl;
process.env.UPLOAD_DIR = "test-uploads";
process.env.LOGIN_RATE_LIMIT = "1000";
process.env.ADMIN_EMAIL = "admin@biodata.local";
process.env.ADMIN_USERNAME = "attabiodata";
process.env.ADMIN_PASSWORD = adminPassword;
// Pengujian memakai penyimpanan disk lokal agar tidak menulis ke Vercel Blob.
process.env.BLOB_READ_WRITE_TOKEN = "";
