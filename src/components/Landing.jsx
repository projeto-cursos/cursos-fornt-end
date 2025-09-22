export default function Landing() {
  const nomes = ["Yukas", "Rhuan", "Fabrício", "Guto", "Isaque", "Bruno"]

  return (
    <div style={{ textAlign: "center", color: "#fff", paddingTop: "100px" }}>
      <h1 style={{ fontSize: "48px", marginBottom: "20px" }}>Bem-vindo à Plataforma</h1>
      <p style={{ fontSize: "20px", marginBottom: "30px" }}>Criado por:</p>
      <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "15px" }}>
        {nomes.map((nome, i) => (
          <span key={i} style={{
            background: "rgba(255,255,255,0.2)",
            padding: "10px 20px",
            borderRadius: "12px",
            fontSize: "18px"
          }}>
            {nome}
          </span>
        ))}
      </div>
    </div>
  )
}
