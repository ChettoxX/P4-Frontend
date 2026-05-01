import { useState } from "react";
import { apiFetch } from "@/api/api";
import "./postform.css";

export default function PostForm({ onPostCreated }: { onPostCreated?: () => void }) {
  const [texto, setTexto] = useState("");

  const contenidoValido = texto.trim().length > 0;

  async function enviarPost(ev: React.FormEvent) {
    ev.preventDefault();
    if (!contenidoValido) return;

    try {
      await apiFetch("/posts", {
        method: "POST",
        body: JSON.stringify({ contenido: texto }),
      });
      setTexto("");
      if (onPostCreated) onPostCreated();
    } catch (err) {
      console.error("Fallo al crear publicacion:", err);
    }
  }

  return (
    <form className="post-form" onSubmit={enviarPost}>
      <textarea
        placeholder="¿Que hay de nuevo en nebrija?"
        value={texto}
        onChange={(ev) => setTexto(ev.target.value)}
      />
      <button
        className="post-form-button"
        type="submit"
        disabled={!contenidoValido}
      >
        Publicar
      </button>
    </form>
  );
}