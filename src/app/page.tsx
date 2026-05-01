"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { apiFetch, mapPost } from "@/api/api";
import PostForm from "./components/postform";
import PostCard from "./components/postcard";
import "./page.css";

export default function Home() {
  const router = useRouter();
  const [publicaciones, setPublicaciones] = useState<any[]>([]);
  const [pagina, setPagina] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(1);
  const [cargando, setCargando] = useState(true);

  async function cargarPublicaciones(numPagina: number = 1) {
    setCargando(true);
    try {
      const respuesta = await apiFetch(`/home?page=${numPagina}&limit=10`);
      const postsMapeados = (respuesta.posts || []).map(mapPost);
      setPublicaciones(postsMapeados);
      setTotalPaginas(respuesta.paginacion?.totalPages ?? 1);
      setPagina(numPagina);
    } catch (err) {
      console.error("Fallo al cargar publicaciones:", err);
      router.push("/login");
    } finally {
      setCargando(false);
    }
  }

  function irPaginaAnterior() {
    cargarPublicaciones(pagina - 1);
  }

  function irPaginaSiguiente() {
    cargarPublicaciones(pagina + 1);
  }

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }
    cargarPublicaciones();
  }, []);

  return (
    <div className="home-container">
      <h1 className="home-title">Inicio</h1>

      <PostForm onPostCreated={() => cargarPublicaciones(pagina)} />

      {cargando ? (
        <p className="home-loading">Cargando...</p>
      ) : (
        <>
          {publicaciones.map((pub) => (
            <PostCard
              key={pub.id}
              post={pub}
              onUpdate={() => cargarPublicaciones(pagina)}
            />
          ))}

          <div className="pagination">
            <button
              className="pagination-button"
              disabled={pagina <= 1}
              onClick={irPaginaAnterior}
            >
              Anterior
            </button>
            <span className="pagination-info">
              Página {pagina} de {totalPaginas}
            </span>
            <button
              className="pagination-button"
              disabled={pagina >= totalPaginas}
              onClick={irPaginaSiguiente}
            >
              Siguiente
            </button>
          </div>
        </>
      )}
    </div>
  );
}