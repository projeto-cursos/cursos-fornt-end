import { Link } from "react-router-dom"

export default function Navbar() {
  return (
    <nav style={{
      background: "#fff",
      padding: "15px 30px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      boxShadow: "0px 2px 6px rgba(0,0,0,0.1)"
    }}>
      <h1 style={{ color: "#6C63FF" }}>Plataforma de Cursos</h1>
      <div>
        <Link to="/" style={{ marginRight: "20px", textDecoration: "none", color: "#333" }}>Início</Link>
        <Link to="/admin" style={{ textDecoration: "none", color: "#333" }}>Admin</Link>
      </div>
    </nav>
  )
}
