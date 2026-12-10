import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { messagesApi } from "../../lib/api/admin";
import { Notice } from "../components/Notice";
import { EmptyState, LoadingState, PageHeader } from "../components/ui";

function formatDate(value: string): string {
  return new Date(value).toLocaleString("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default function MessagesPage() {
  const queryClient = useQueryClient();
  const list = useQuery({
    queryKey: ["admin", "messages"],
    queryFn: messagesApi.list,
  });

  function refresh() {
    queryClient.invalidateQueries({ queryKey: ["admin", "messages"] });
    queryClient.invalidateQueries({ queryKey: ["admin", "dashboard"] });
  }

  const markRead = useMutation({ mutationFn: messagesApi.markRead, onSuccess: refresh });
  const remove = useMutation({ mutationFn: messagesApi.remove, onSuccess: refresh });

  const messages = list.data?.messages ?? [];
  const unread = list.data?.unread ?? 0;

  return (
    <div>
      <PageHeader
        title="Pesan"
        description={`Pesan masuk dari formulir kontak. ${unread} pesan belum dibaca.`}
      />

      <section className="admin-card">
        {list.isLoading ? <LoadingState /> : null}
        <Notice error={list.error ?? markRead.error ?? remove.error} />

        {!list.isLoading && messages.length === 0 ? (
          <EmptyState>Belum ada pesan masuk.</EmptyState>
        ) : null}

        {messages.map((message) => (
          <article
            className={message.isRead ? "admin-message" : "admin-message is-unread"}
            key={message.id}
          >
            <header>
              <h3>
                {message.nama} · {message.subjek || "Tanpa subjek"}
              </h3>
              <time>{formatDate(message.createdAt)}</time>
            </header>
            <p className="is-muted">
              {message.email}
              {message.isRead ? "" : " · Belum dibaca"}
            </p>
            <p>{message.pesan}</p>
            <div className="admin-message-actions">
              {!message.isRead ? (
                <button
                  className="admin-button is-small"
                  type="button"
                  onClick={() => markRead.mutate(message.id)}
                  disabled={markRead.isPending}
                >
                  Tandai dibaca
                </button>
              ) : null}
              <button
                className="admin-button is-small is-danger"
                type="button"
                onClick={() => {
                  if (window.confirm("Hapus pesan ini?")) remove.mutate(message.id);
                }}
                disabled={remove.isPending}
              >
                Hapus
              </button>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
