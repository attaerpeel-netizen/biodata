import type { ReactNode } from "react";

export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="admin-page-header">
      <div>
        <p className="admin-eyebrow">ADMIN</p>
        <h1>{title}</h1>
        {description ? <p className="admin-page-description">{description}</p> : null}
      </div>
      {actions ? <div className="admin-page-actions">{actions}</div> : null}
    </div>
  );
}

export function Field({
  label,
  htmlFor,
  hint,
  error,
  children,
}: {
  label: string;
  htmlFor?: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="admin-field">
      <label htmlFor={htmlFor}>{label}</label>
      {children}
      {hint ? <p className="admin-hint">{hint}</p> : null}
      {error ? <p className="admin-field-error">{error}</p> : null}
    </div>
  );
}

export function SectionCard({
  title,
  description,
  actions,
  children,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="admin-card">
      <div className="admin-card-header">
        <div>
          <h2>{title}</h2>
          {description ? <p className="admin-hint">{description}</p> : null}
        </div>
        {actions}
      </div>
      {children}
    </section>
  );
}

export function LoadingState({ label = "Memuat data…" }: { label?: string }) {
  return <p className="admin-state">{label}</p>;
}

export function EmptyState({ children }: { children: ReactNode }) {
  return <p className="admin-state admin-state-empty">{children}</p>;
}

export function StatusBadge({ published }: { published: boolean }) {
  return (
    <span className={published ? "admin-badge is-live" : "admin-badge"}>
      {published ? "Terbit" : "Draft"}
    </span>
  );
}
