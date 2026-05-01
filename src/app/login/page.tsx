"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { login, register } from "@/api/auth";
import "./login.css";

export default function LoginPage() {
  const router = useRouter();
  const [modoLogin, setModoLogin] = useState(true);
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);
  const [formulario, setFormulario] = useState({
    username: "",
    email: "",
    password: "",
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) router.push("/");
  }, []);

  function actualizarCampo(campo: string, valor: string) {
    setFormulario((prev) => ({ ...prev, [campo]: valor }));
  }

  function alternarModo() {
    setModoLogin(!modoLogin);
    setError("");
  }

  async function enviarFormulario(ev: React.FormEvent) {
    ev.preventDefault();
    setError("");
    setCargando(true);

    const timeout = setTimeout(() => {
      setCargando(false);
      setError("Se agotó el tiempo de espera. Vuelve a intentarlo.");
    }, 10000);

    try {
      if (modoLogin) {
        await login(formulario.email, formulario.password);
      } else {
        await register(formulario.username, formulario.email, formulario.password);
      }
      clearTimeout(timeout);
      router.push("/");
    } catch (err: any) {
      clearTimeout(timeout);
      console.error("Error de autenticacion:", err);
      setError(err.message || "Ha ocurrido un error");
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="login-container">
      <h1 className="login-title">
        {modoLogin ? "Iniciar Sesión" : "Crear Cuenta"}
      </h1>

      {error && <div className="login-error">{error}</div>}

      <form onSubmit={enviarFormulario}>
        {!modoLogin && (
          <div className="login-form-group">
            <label className="login-label">Username</label>
            <input
              className="login-input"
              type="text"
              placeholder="Tu nombre de usuario"
              value={formulario.username}
              onChange={(ev) => actualizarCampo("username", ev.target.value)}
              required={!modoLogin}
            />
          </div>
        )}

        <div className="login-form-group">
          <label className="login-label">Email</label>
          <input
            className="login-input"
            type="email"
            placeholder="tu@nebrija.es"
            value={formulario.email}
            onChange={(ev) => actualizarCampo("email", ev.target.value)}
            pattern="[a-zA-Z0-9._%+-]+@nebrija\.es"
            title="Debe ser un correo @nebrija.es"
            required
          />
        </div>

        <div className="login-form-group">
          <label className="login-label">Contraseña</label>
          <input
            className="login-input"
            type="password"
            placeholder="••••••••"
            value={formulario.password}
            onChange={(ev) => actualizarCampo("password", ev.target.value)}
            required
          />
        </div>

        <button
          className="login-submit"
          type="submit"
          disabled={cargando}
        >
          {cargando ? "Cargando..." : modoLogin ? "Iniciar Sesión" : "Registrarse"}
        </button>
      </form>

      <p className="login-toggle-text">
        {modoLogin ? "¿No tienes cuenta?" : "¿Ya tienes cuenta?"}
      </p>

      <button className="login-toggle-button" onClick={alternarModo}>
        {modoLogin ? "Crear cuenta" : "Iniciar sesión"}
      </button>
    </div>
  );
}