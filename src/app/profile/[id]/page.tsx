"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { apiFetch, mapPost } from "@/api/api";
import PostCard from "@/app/components/postcard";
import "../profile.css";

export default function Profile() {
  const router = useRouter();
  const params = useParams();
  const [usuario, setUsuario] = useState<any>(null);
  const [publicaciones, setPublicaciones] = useState<any[]>([]);
  const [pagina, setPagina] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(1);
  const [cargando, setCargando] = useState(true);
  const [siguiendo, setSiguiendo] = useState(false);

  function esPerfilPropio() {
    return params.id === "me";
  }

  async function cargarPerfil(userId: string, numPagina: number = 1) {
    setCargando(true);
    try {
      const respuesta = await apiFetch(`/users/${userId}/profile`);
      const datosUsuario = respuesta.user || respuesta;
      setUsuario(datosUsuario);
      setSiguiendo(datosUsuario.teSigue || false);

      const datosPost = respuesta.posts || await apiFetch(`/users/${userId}/posts?page=${numPagina}&limit=10`);
      setPublicaciones((datosPost.posts || datosPost || []).map(mapPost));
      setTotalPaginas(1);
      setPagina(numPagina);
    } catch (err) {
      console.error("Fallo al cargar perfil:", err);
    } finally {
      setCargando(false);
    }
  }

  async function toggleSeguir() {
    if (!usuario) return;
    try {
      await apiFetch(`/users/${usuario._id}/follow`, { method: "POST" });
      setSiguiendo(!siguiendo);
    } catch (err) {
      console.error("Fallo al seguir/dejar de seguir:", err);
    }
  }

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }

    const idParam = params.id as string;

    if (idParam === "me") {
      apiFetch("/users/me")
        .then((datos) => {
          cargarPerfil(datos._id);
        })
        .catch(() => {
          router.push("/login");
        });
    } else {
      cargarPerfil(idParam);
    }
  }, [params.id]);

  if (cargando) return <p className="profile-loading">Cargando...</p>;
  if (!usuario) return <p className="profile-loading">Usuario no encontrado</p>;

  return (
    <div className="profile-container">
      <Link href="/" className="profile-back">
        ← Volver a Inicio
      </Link>

      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-info">
            <h1>@{usuario.username}</h1>
            <p className="profile-email">{usuario.email}</p>
          </div>

          {!esPerfilPropio() && (
            <button
              className={`profile-follow-button ${siguiendo ? "following" : ""}`}
              onClick={toggleSeguir}
            >
              {siguiendo ? "Dejar de seguir" : "Seguir"}
            </button>
          )}
        </div>

        {usuario.bio && <p className="profile-bio">{usuario.bio}</p>}

        <div className="profile-stats">
          <div>
            <span className="profile-stat-value">{usuario.seguidores?.length ?? 0}</span>
            <span className="profile-stat-label"> seguidores</span>
          </div>
          <div>
            <span className="profile-stat-value">{usuario.siguiendo?.length ?? 0}</span>
            <span className="profile-stat-label"> siguiendo</span>
          </div>
          <div>
            <span className="profile-stat-value">{usuario.posts?.length ?? 0}</span>
            <span className="profile-stat-label"> posts</span>
          </div>
        </div>
      </div>

      <h3 className="profile-posts-title">Posts de @{usuario.username}</h3>

      {publicaciones.length === 0 ? (
        <p className="profile-no-posts">No hay posts todavía.</p>
      ) : (
        publicaciones.map((pub) => (
          <PostCard key={pub.id} post={pub} onUpdate={() => cargarPerfil(usuario._id, pagina)} />
        ))
      )}

      {totalPaginas > 1 && (
        <div className="profile-pagination">
          <button
            className="profile-pagination-button"
            disabled={pagina <= 1}
          >
            Anterior
          </button>
          <span className="profile-pagination-info">
            Página {pagina} de {totalPaginas}
          </span>
          <button
            className="profile-pagination-button"
            disabled={pagina >= totalPaginas}
          >
            Siguiente
          </button>
        </div>
      )}
    </div>
  );
}