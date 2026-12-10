import { ApiError } from "../../lib/api/client";

export function errorMessage(error: unknown): string {
  if (error instanceof ApiError) return error.message;
  if (error instanceof Error) return error.message;
  return "Terjadi kesalahan";
}

export function fieldError(error: unknown, field: string): string | undefined {
  if (error instanceof ApiError) return error.fields?.[field];
  return undefined;
}
