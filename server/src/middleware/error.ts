import type { NextFunction, Request, Response } from "express";
import { MulterError } from "multer";
import { Prisma } from "@prisma/client";
import { AppError } from "../lib/errors";

export function notFoundHandler(req: Request, res: Response) {
  res.status(404).json({
    error: { code: "NOT_FOUND", message: `Endpoint ${req.method} ${req.path} tidak ditemukan` },
  });
}

export function errorHandler(
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  void _next;
  if (error instanceof AppError) {
    res.status(error.status).json({
      error: {
        code: error.code,
        message: error.message,
        ...(error.fields ? { fields: error.fields } : {}),
      },
    });
    return;
  }

  if (error instanceof MulterError) {
    const message =
      error.code === "LIMIT_FILE_SIZE"
        ? "Ukuran file melebihi batas yang diizinkan"
        : "Upload file gagal";
    res.status(error.code === "LIMIT_FILE_SIZE" ? 413 : 400).json({
      error: { code: "UPLOAD_ERROR", message },
    });
    return;
  }

  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2002") {
      res.status(409).json({
        error: { code: "CONFLICT", message: "Data dengan nilai unik tersebut sudah ada" },
      });
      return;
    }
    if (error.code === "P2025") {
      res.status(404).json({ error: { code: "NOT_FOUND", message: "Data tidak ditemukan" } });
      return;
    }
    if (error.code === "P2003") {
      res.status(409).json({
        error: { code: "RELATION_ERROR", message: "Data masih terhubung dengan data lain" },
      });
      return;
    }
  }

  if (error instanceof SyntaxError && "body" in error) {
    res.status(400).json({ error: { code: "INVALID_JSON", message: "Format JSON tidak valid" } });
    return;
  }

  const message = error instanceof Error ? error.message : "Terjadi kesalahan tak terduga";
  res.status(500).json({ error: { code: "INTERNAL_ERROR", message } });
}
