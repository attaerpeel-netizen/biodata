export type FieldErrors = Record<string, string>;

export class AppError extends Error {
  readonly status: number;
  readonly code: string;
  readonly fields?: FieldErrors;

  constructor(status: number, code: string, message: string, fields?: FieldErrors) {
    super(message);
    this.status = status;
    this.code = code;
    this.fields = fields;
  }
}

export class ValidationError extends AppError {
  constructor(fields: FieldErrors, message = "Data yang dikirim tidak valid") {
    super(422, "VALIDATION_ERROR", message, fields);
  }
}

export function notFound(entity: string): AppError {
  return new AppError(404, "NOT_FOUND", `${entity} tidak ditemukan`);
}
