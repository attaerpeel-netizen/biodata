import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { authApi } from "../lib/api/admin";

const NAV_ITEMS = [
  { to: "/admin/dashboard", label: "Dashboard" },
  { to: "/admin/projects", label: "Proyek" },
  { to: "/admin/profile", label: "Profil" },
  { to: "/admin/skills", label: "Skill" },
  { to: "/admin/hobbies", label: "Hobi" },
  { to: "/admin/experience", label: "Pengalaman" },
  { to: "/admin/education", label: "Pendidikan" },
  { to: "/admin/certificates", label: "Sertifikat" },
  { to: "/admin/messages", label: "Pesan" },
  { to: "/admin/media", label: "Media" },
  { to: "/admin/settings", label: "Pengaturan" },
];

function initialTheme(): "light" | "dark" {
  return localStorage.getItem("portfolio-theme") === "light" ? "light" : "dark";
}

export default function AdminLayout() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [theme, setTheme] = useState<"light" | "dark">(initialTheme);
  const { data } = useQuery({
    queryKey: ["auth", "me"],
    queryFn: authApi.me,
    staleTime: 60_000,
  });

  const logout = useMutation({
    mutationFn: authApi.logout,
    onSettled: () => {
      queryClient.clear();
      navigate("/admin/login", { replace: true });
    },
  });

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
  }

  return (
    <div className="page admin-shell" data-theme={theme}>
      <aside className="admin-sidebar">
        <a className="admin-brand" href="/">
          <span className="admin-brand-mark">CMS</span>
          <span>
            Biodata
            <small>Content Manager</small>
          </span>
        </a>

        <nav className="admin-nav" aria-label="Navigasi admin">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                isActive ? "admin-nav-link is-active" : "admin-nav-link"
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="admin-sidebar-footer">
          <a className="admin-sidebar-link" href="/">
            Lihat situs ↗
          </a>
          <button className="admin-sidebar-link" type="button" onClick={toggleTheme}>
            {theme === "dark" ? "Mode terang" : "Mode gelap"}
          </button>
          <button
            className="admin-sidebar-link is-danger"
            type="button"
            onClick={() => logout.mutate()}
            disabled={logout.isPending}
          >
            {logout.isPending ? "Keluar…" : "Keluar"}
          </button>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <p>
            Masuk sebagai <strong>{data?.admin.name ?? "Admin"}</strong>
          </p>
          <span className="admin-badge">{data?.admin.role ?? "ADMIN"}</span>
        </header>
        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
