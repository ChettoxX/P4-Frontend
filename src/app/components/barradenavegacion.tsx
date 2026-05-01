"use client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LogOut, User, Home } from "lucide-react";
import { logout } from "@/api/auth";
import "./barradenavegacion.css";

export default function Navbar() {
  const router = useRouter();

  function cerrarSesion() {
    logout();
    router.push("/login");
  }

  return (
    <nav className="navbar">
      <h2 className="navbar-title">NebrijaSocial</h2>

      <div className="navbar-links">
        <Link href="/" className="navbar-link">
          <Home size={22} />
        </Link>

        <Link href="/profile/me" className="navbar-link">
          <User size={22} />
        </Link>
      </div>

      <button className="navbar-button" onClick={cerrarSesion}>
        <LogOut size={22} />
      </button>
    </nav>
  );
}