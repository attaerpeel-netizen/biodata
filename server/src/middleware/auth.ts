import type { NextFunction, Request, Response } from "express";
import rateLimit from "express-rate-limit";
import { prisma } from "../db";
import { env } from "../env";
import { AppError } from "../lib/errors";
import { hashToken } from "../lib/security";

export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: env.loginRateLimit,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    error: {
      code: "RATE_LIMITED",
      message: "Terlalu banyak percobaan login. Coba lagi dalam 15 menit.",
    },
  },
});

export const messageLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    error: {
      code: "RATE_LIMITED",
      message: "Terlalu banyak pesan terkirim. Coba lagi nanti.",
    },
  },
});

export async function requireAuth(req: Request, res: Response, next: NextFunction) {
  const token: unknown = req.cookies?.[env.sessionCookie];
  if (typeof token !== "string" || token.length === 0) {
    throw new AppError(401, "UNAUTHORIZED", "Silakan login terlebih dahulu");
  }

  const session = await prisma.session.findUnique({
    where: { tokenHash: hashToken(token) },
    include: { admin: true },
  });

  if (!session || session.expiresAt.getTime() < Date.now() || !session.admin.isActive) {
    res.clearCookie(env.sessionCookie, { path: "/" });
    throw new AppError(401, "UNAUTHORIZED", "Sesi berakhir, silakan login kembali");
  }

  req.adminUser = session.admin;
  next();
}

function requestHost(req: Request): string {
  const forwarded = req.headers["x-forwarded-host"];
  const value = Array.isArray(forwarded) ? forwarded[0] : forwarded;
  return value ?? req.headers.host ?? "";
}

function isAllowedOrigin(req: Request, origin: string): boolean {
  if (env.appOrigins.includes(origin)) return true;

  // Permintaan same-origin selalu boleh: frontend dan API berada di domain yang sama.
  try {
    const parsed = new URL(origin);
    return parsed.host === requestHost(req) && parsed.protocol === `${req.protocol}:`;
  } catch {
    return false;
  }
}

export function requireTrustedRequest(req: Request, _res: Response, next: NextFunction) {
  if (req.method === "GET" || req.method === "HEAD" || req.method === "OPTIONS") {
    next();
    return;
  }

  const origin = req.headers.origin;
  if (origin && !isAllowedOrigin(req, origin)) {
    throw new AppError(403, "INVALID_ORIGIN", "Asal permintaan tidak diizinkan");
  }

  if (req.headers["x-requested-with"] !== "XMLHttpRequest") {
    throw new AppError(403, "CSRF_REJECTED", "Permintaan tidak memiliki header keamanan");
  }

  next();
}

export function publicAdmin(admin: { id: string; email: string; name: string; role: string }) {
  return { id: admin.id, email: admin.email, name: admin.name, role: admin.role };
}
