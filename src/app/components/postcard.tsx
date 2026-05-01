import Link from "next/link";
import { apiFetch } from "@/api/api";
import "./postcard.css";

export default function PostCard({ post, onUpdate }: { post: any; onUpdate?: () => void }) {

  function formatearFecha(fecha: string) {
    if (!fecha) return "";
    return new Date(fecha).toLocaleDateString("es-ES", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  async function darLike(ev: React.MouseEvent) {
    ev.preventDefault();
    ev.stopPropagation();
    try {
      await apiFetch(`/posts/${post.id}/like`, { method: "POST" });
      if (onUpdate) onUpdate();
    } catch (err) {
      console.error("Fallo al dar like:", err);
    }
  }

  async function hacerRetweet(ev: React.MouseEvent) {
    ev.preventDefault();
    ev.stopPropagation();
    try {
      await apiFetch(`/posts/${post.id}/retweet`, { method: "POST" });
      if (onUpdate) onUpdate();
    } catch (err) {
      console.error("Fallo al hacer retweet:", err);
    }
  }

  return (
    <Link href={`/post/${post.id}`} className="post-card">
      <p className="post-card-author">@{post.author?.username}</p>

      <div className="post-card-content">{post.content}</div>

      <span className="post-card-date">{formatearFecha(post.createdAt)}</span>

      <div className="post-card-actions">
        <button className="post-card-button" onClick={darLike}>
          ❤️ {post.likes ?? 0}
        </button>
        <button className="post-card-button" onClick={hacerRetweet}>
          🔁 {post.retweets ?? 0}
        </button>
      </div>
    </Link>
  );
}