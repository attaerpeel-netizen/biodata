import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { dashboardApi } from "../../lib/api/admin";
import { Notice } from "../components/Notice";
import { LoadingState, PageHeader } from "../components/ui";

const QUICK_LINKS = [
  { to: "/admin/projects", label: "Kelola proyek" },
  { to: "/admin/profile", label: "Perbarui profil" },
  { to: "/admin/messages", label: "Baca pesan" },
  { to: "/admin/media", label: "Media library" },
];

export default function DashboardPage() {
  const dashboard = useQuery({
    queryKey: ["admin", "dashboard"],
    queryFn: dashboardApi.get,
  });

  if (dashboard.isLoading) {
    return (
      <div>
        <PageHeader title="Dashboard" />
        <LoadingState />
      </div>
    );
  }

  const data = dashboard.data;

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Ringkasan konten dan aktivitas terbaru portofolio Anda."
      />

      {dashboard.error ? <Notice error={dashboard.error} /> : null}

      {data ? (
        <>
          <div className="admin-stats">
            <div className="admin-stat">
              <span>Total proyek</span>
              <strong>{data.stats.projects}</strong>
            </div>
            <div className="admin-stat">
              <span>Proyek terbit</span>
              <strong>{data.stats.publishedProjects}</strong>
            </div>
            <div className="admin-stat">
              <span>Skill</span>
              <strong>{data.stats.skills}</strong>
            </div>
            <div className="admin-stat">
              <span>Sertifikat</span>
              <strong>{data.stats.certificates}</strong>
            </div>
            <div className="admin-stat">
              <span>Pesan belum dibaca</span>
              <strong>{data.stats.unread}</strong>
            </div>
            <div className="admin-stat">
              <span>Media</span>
              <strong>{data.stats.media}</strong>
            </div>
          </div>

          <section className="admin-card">
            <div className="admin-card-header">
              <h2>Pesan terbaru</h2>
              <Link className="admin-button is-small" to="/admin/messages">
                Lihat semua
              </Link>
            </div>
            {data.recentMessages.length === 0 ? (
              <p className="admin-state">Belum ada pesan masuk.</p>
            ) : (
              data.recentMessages.map((message) => (
                <div className="admin-message" key={message.id}>
                  <header>
                    <h3>
                      {message.nama} · {message.subjek || "Tanpa subjek"}
                    </h3>
                    <time>{new Date(message.createdAt).toLocaleString("id-ID")}</time>
                  </header>
                  <p>{message.pesan}</p>
                </div>
              ))
            )}
          </section>

          <section className="admin-card">
            <div className="admin-card-header">
              <h2>Aksi cepat</h2>
            </div>
            <div className="admin-row-actions">
              {QUICK_LINKS.map((link) => (
                <Link className="admin-button" key={link.to} to={link.to}>
                  {link.label}
                </Link>
              ))}
            </div>
          </section>
        </>
      ) : null}
    </div>
  );
}
