Práctica 4

Clon de Twitter desarrollado con Next.js 

Requisitos
npm 

Instalación   npm install
Instalar dependencias   npm run dev

src/
  api/
    api.ts          → Config base de la API y headers
    auth.ts         → Login, register, logout
  app/
    components/
      barradenavegacion.tsx → Navbar global
      postcard.tsx          → Tarjeta de post
      postform.tsx          → Formulario de publicación
    login/page.tsx          → Login y registro
    post/[id]/page.tsx      → Detalle de post
    profile/[id]/page.tsx   → Perfil de usuario
    layout.tsx              → Layout principal
    page.tsx                → Home
    globals.css             → Estilos globales

Navegación:
Home: feed paginado, crear posts, like/retweet, clic en post lleva al detalle
Detalle: post completo con autor, fecha, like/retweet, comentarios y formulario para comentar
Perfil: datos del usuario, stats (seguidores/seguidos/posts), botón seguir/dejar de seguir, posts paginados
Login/Registro: dos formularios alternables sin cambio de página, redirección a Home tras autenticarse

Datos anidados:
Home usa paginación (page y limit) mapeando cada post a PostCard
Detalle obtiene post + comentarios anidados en un solo endpoint
Perfil combina datos del usuario y sus posts desde endpoints separados
Tras cada interacción se recargan los datos para reflejar cambios

Autenticación:
JWT en localStorage
Header Authorization: Bearer <token> en todas las peticiones
Sin token → redirección a /login

