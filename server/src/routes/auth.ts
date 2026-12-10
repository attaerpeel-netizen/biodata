import { Router } from "express";
import { prisma } from "../db";
import { env } from "../env";
import { AppError } from "../lib/errors";
import { generateToken, hashPassword, hashToken, verifyPassword } from "../lib/security";
import { parseBody } from "../lib/validate";
import { loginLimiter, publicAdmin, requireAuth } from "../middleware/auth";
import { loginSchema, passwordSchema } from "../schemas";

export const authRouter = Router();

authRouter.post("/login", loginLimiter, async (req, res) => {
  const input = parseBody(loginSchema, req.body);

  const admin = await prisma.adminUser.findFirst({
    where: {
      OR: [{ email: input.identifier }, { username: input.identifier }],
    },
  });
  if (!admin || !admin.isActive) {
    throw new AppError(401, "INVALID_CREDENTIALS", "Username atau password salah");
  }

  const valid = await verifyPassword(input.password, admin.passwordHash);
  if (!valid) {
    throw new AppError(401, "INVALID_CREDENTIALS", "Username atau password salah");
  }

  const token = generateToken();
  const expiresAt = new Date(Date.now() + env.sessionDays * 24 * 60 * 60 * 1000);

  await prisma.$transaction([
    prisma.session.create({
      data: {
        tokenHash: hashToken(token),
        adminId: admin.id,
        expiresAt,
        ip: req.ip ?? null,
        userAgent: req.get("user-agent")?.slice(0, 255) ?? null,
      },
    }),
    prisma.adminUser.update({ where: { id: admin.id }, data: { lastLoginAt: new Date() } }),
    prisma.session.deleteMany({
      where: { adminId: admin.id, expiresAt: { lt: new Date() } },
    }),
  ]);

  res.cookie(env.sessionCookie, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: env.isProduction,
    path: "/",
    expires: expiresAt,
  });

  res.json({ admin: publicAdmin(admin) });
});

authRouter.post("/logout", async (req, res) => {
  const token: unknown = req.cookies?.[env.sessionCookie];
  if (typeof token === "string" && token.length > 0) {
    await prisma.session.deleteMany({ where: { tokenHash: hashToken(token) } });
  }
  res.clearCookie(env.sessionCookie, { path: "/" });
  res.status(204).end();
});

authRouter.get("/me", requireAuth, (req, res) => {
  const admin = req.adminUser;
  if (!admin) throw new AppError(401, "UNAUTHORIZED", "Silakan login terlebih dahulu");
  res.json({ admin: publicAdmin(admin) });
});

authRouter.patch("/password", requireAuth, async (req, res) => {
  const admin = req.adminUser;
  if (!admin) throw new AppError(401, "UNAUTHORIZED", "Silakan login terlebih dahulu");

  const input = parseBody(passwordSchema, req.body);
  const valid = await verifyPassword(input.currentPassword, admin.passwordHash);
  if (!valid) {
    throw new AppError(400, "INVALID_PASSWORD", "Password saat ini tidak sesuai", {
      currentPassword: "Password saat ini tidak sesuai",
    });
  }

  const passwordHash = await hashPassword(input.newPassword);
  const currentToken: unknown = req.cookies?.[env.sessionCookie];
  const currentHash = typeof currentToken === "string" ? hashToken(currentToken) : "";

  await prisma.$transaction([
    prisma.adminUser.update({ where: { id: admin.id }, data: { passwordHash } }),
    prisma.session.deleteMany({
      where: { adminId: admin.id, tokenHash: { not: currentHash } },
    }),
  ]);

  res.status(204).end();
});
