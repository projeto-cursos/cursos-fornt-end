import { useEffect, useState } from "react"
import axios from "axios"

export default function CursosCrud() {
  const [cursos, setCursos] = useState([])
  const [form, setForm] = useState({ id: null, titulo: "", descricao: "", carga_horaria: "" })

  const API = "http://localhost:5000/api/cursos"

  const fetchCursos = async () => {
    try {
      const res = await axios.get(API)
      setCursos(res.data)
    } catch {
      alert("Erro ao carregar cursos")
    }
  }

  useEffect(() => { fetchCursos() }, [])

  const salvar = async () => {
    try {
      if (form.id) {
        await axios.put(`${API}/${form.id}`, form)
      } else {
        await axios.post(API, form)
      }
      setForm({ id: null, titulo: "", descricao: "", carga_horaria: "" })
      fetchCursos()
    } catch {
      alert("Erro ao salvar curso")
    }
  }

  const deletar = async (id) => {
    try {
      await axios.delete(`${API}/${id}`)
      fetchCursos()
    } catch {
      alert("Erro ao excluir curso")
    }
  }

  return (
    <div className="container">
      <h2 style={{ color: "#fff", marginBottom: "20px" }}>Administração de Cursos</h2>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        {/* Formulário */}
        <div className="card">
          <h3>{form.id ? "Editar Curso" : "Novo Curso"}</h3>
          <input
            placeholder="Título"
            value={form.titulo}
            onChange={e => setForm({ ...form, titulo: e.target.value })}
            style={{ width: "100%", marginBottom: "10px", padding: "8px" }}
          />
          <textarea
            placeholder="Descrição"
            value={form.descricao}
            onChange={e => setForm({ ...form, descricao: e.target.value })}
            style={{ width: "100%", marginBottom: "10px", padding: "8px" }}
          />
          <input
            placeholder="Carga Horária"
            value={form.carga_horaria}
            onChange={e => setForm({ ...form, carga_horaria: e.target.value })}
            style={{ width: "100%", marginBottom: "10px", padding: "8px" }}
          />
          <button onClick={salvar} style={{
            background: "#6C63FF", color: "#fff", border: "none", padding: "10px 20px", borderRadius: "6px"
          }}>
            {form.id ? "Atualizar" : "Salvar"}
          </button>
        </div>

        {/* Lista */}
        <div className="card">
          <h3>Cursos</h3>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {cursos.map(c => (
              <li key={c.id} style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: "1px solid #ddd",
                padding: "10px 0"
              }}>
                <div>
                  <strong>{c.titulo}</strong><br />
                  <small>{c.descricao} | {c.carga_horaria}h</small>
                </div>
                <div>
                  <button onClick={() => setForm(c)} style={{ marginRight: "10px", color: "blue" }}>Editar</button>
                  <button onClick={() => deletar(c.id)} style={{ color: "red" }}>Excluir</button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
