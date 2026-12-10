import { useQuery } from "@tanstack/react-query";
import { Navigate, Outlet } from "react-router-dom";
import { authApi } from "../lib/api/admin";

export default function RequireAuth() {
  const { isLoading, isError } = useQuery({
    queryKey: ["auth", "me"],
    queryFn: authApi.me,
    retry: false,
    staleTime: 0,
  });

  if (isLoading) {
    return <div className="page admin-route-loading">Memeriksa sesi…</div>;
  }

  if (isError) {
    return <Navigate to="/admin/login" replace />;
  }

  return <Outlet />;
}
