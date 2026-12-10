import { ApiError } from "../../lib/api/client";
import { errorMessage } from "./formErrors";

export function Notice({
  error,
  success,
}: {
  error?: unknown;
  success?: string | null;
}) {
  if (error) {
    const message = errorMessage(error);
    const fields =
      error instanceof ApiError && error.fields
        ? Object.values(error.fields).join(" · ")
        : "";
    return (
      <div className="admin-notice is-error" role="alert">
        <strong>{message}</strong>
        {fields && fields !== message ? <span>{fields}</span> : null}
      </div>
    );
  }

  if (success) {
    return (
      <div className="admin-notice is-success" role="status">
        {success}
      </div>
    );
  }

  return null;
}
