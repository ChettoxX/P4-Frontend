"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { apiFetch, mapPost } from "@/api/api";
import "../post.css";

export default function PostDetail() {
  const router = useRouter();
  const { id } = useParams();
  const [post, setPost] = useState<any>(null);
  const [listaComentarios, setListaComentarios] = useState<any[]>([]);
  const [textoComentario, setTextoComentario] = useState("");
  const [cargando, setCargando] = useState(true);

  function formatearFecha(fecha: string) {
    if (!fecha) return "";
    return new Date(fecha).toLocaleDateString("es-ES", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  async function obtenerPost() {
    try {
      const datos = await apiFetch(`/posts/${id}`);
      const postMapeado = mapPost(datos);
      setPost(postMapeado);
      setListaComentarios(postMapeado.comments || []);
    } catch (err) {
      console.error("Fallo al obtener post:", err);
    } finally {
      setCargando(false);
    }
  }

  async function darLike() {
    try {
      await apiFetch(`/posts/${id}/like`, { method: "POST" });
      obtenerPost();
    } catch (err) {
      console.error("Fallo al dar like:", err);
    }
  }

  async function hacerRetweet() {
    try {
      await apiFetch(`/posts/${id}/retweet`, { method: "POST" });
      obtenerPost();
    } catch (err) {
      console.error("Fallo al hacer retweet:", err);
    }
  }

  async function enviarComentario(ev: React.FormEvent) {
    ev.preventDefault();
    if (!textoComentario.trim()) return;

    try {
      await apiFetch(`/posts/${id}/comment`, {
        method: "POST",
        body: JSON.stringify({ contenido: textoComentario }),
      });
      setTextoComentario("");
      obtenerPost();
    } catch (err) {
      console.error("Fallo al enviar comentario:", err);
    }
  }

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }
    if (id) obtenerPost();
  }, [id]);

  if (cargando) return <p className="profile-loading">Cargando...</p>;
  if (!post) return <p>Post no encontrado</p>;

  return (
    <div className="post-detail-container">
      <Link href="/" className="post-detail-back">
        ← Volver a Inicio
      </Link>

      <div className="post-detail-card">
        <Link href={`/profile/${post.author?.id}`} className="post-detail-author">
          <h2 className="post-detail-author-name">@{post.author?.username}</h2>
        </Link>

        <p className="post-detail-content">{post.content}</p>

        <span className="post-detail-date">{formatearFecha(post.createdAt)}</span>

        <div className="post-detail-actions">
          <button className="post-detail-button" onClick={darLike}>
            ❤️ {post.likes ?? 0} Likes
          </button>
          <button className="post-detail-button" onClick={hacerRetweet}>
            🔁 {post.retweets ?? 0} Retweets
          </button>
        </div>
      </div>

      <div className="comment-form">
        <h3>Escribir un comentario</h3>
        <form onSubmit={enviarComentario}>
          <textarea
            placeholder="¿Qué estás pensando?"
            value={textoComentario}
            onChange={(ev) => setTextoComentario(ev.target.value)}
          />
          <button className="comment-form-button" type="submit">
            Comentar
          </button>
        </form>
      </div>

      <div className="comments-section">
        <h3>Comentarios ({listaComentarios.length})</h3>
        {listaComentarios.length === 0 ? (
          <p className="no-comments">No hay comentarios todavía. ¡Sé el primero en comentar!</p>
        ) : (
          listaComentarios.map((comentario) => (
            <div key={comentario.id} className="comment-item">
              <Link href={`/profile/${comentario.author?._id}`} className="comment-author">
                <span>@{comentario.author?.username}</span>
              </Link>
              <p className="comment-content">{comentario.content}</p>
              <span className="comment-date">{formatearFecha(comentario.createdAt)}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}