const URL_BASE = "https://backend-p4-klvc.onrender.com/api";

function obtenerToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("token");
}

export const mapPost = (post: any) => {
  const autor = post.autor || post.author;
  return {
    id: post._id,
    content: post.contenido || post.content,
    author: autor
      ? { id: autor._id, username: autor.username }
      : null,
    likes: post.likes?.length ?? 0,
    retweets: post.retweets?.length ?? 0,
    createdAt: post.createdAt || post.created_at,
    comments: (post.comentarios || []).map((c: any) => ({
      id: c._id,
      content: c.contenido || c.content,
      author: c.autor || c.author,
      createdAt: c.fecha || c.createdAt,
    })),
  };
};

export const mapUser = (user: any) => ({
  id: user._id,
  username: user.username,
  email: user.email,
  bio: user.bio || "",
  followers: user.seguidores?.length ?? 0,
  following: user.siguiendo?.length ?? 0,
  postsCount: user.posts?.length ?? 0,
  isFollowing: user.teSigue || false,
});

export async function apiFetch(endpoint: string, options: any = {}) {
  const token = obtenerToken();

  const respuesta = await fetch(`${URL_BASE}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      "x-nombre": "Diego Muñoz Robledo",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  });

  if (!respuesta.ok) {
    try {
      const datos = await respuesta.json();
      throw new Error(datos.message || datos.error || `Error ${respuesta.status}`);
    } catch {
      throw new Error(`Peticion fallida: ${respuesta.status} ${respuesta.statusText}`);
    }
  }

  return respuesta.json();
}