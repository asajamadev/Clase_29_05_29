import { useState, useEffect } from "react"
import { getAlumnos, createAlumno, updateAlumno, deleteAlumno } from "../api/alumnos"
import AlumnoCard from "./AlumnoCard"
import AlumnoForm from "./AlumnoForm"
import { DISCIPLINAS } from "../constants"

export default function AlumnoList() {
  const [alumnos, setAlumnos] = useState([])
  const [search, setSearch] = useState("")
  const [filtroDisciplina, setFiltroDisciplina] = useState("todas")
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)

  const load = () => getAlumnos().then(setAlumnos)

  useEffect(() => { load() }, [])

  const handleSave = async (data) => {
    if (editing) {
      await updateAlumno(editing.id, data)
    } else {
      await createAlumno(data)
    }
    setShowForm(false)
    setEditing(null)
    load()
  }

  const handleEdit = (alumno) => {
    setEditing(alumno)
    setShowForm(true)
  }

  const handleDelete = async (id) => {
    if (!window.confirm("¿Eliminar este alumno?")) return
    await deleteAlumno(id)
    load()
  }

  const filtrados = alumnos.filter((a) => {
    const matchSearch = a.nombre.toLowerCase().includes(search.toLowerCase())
    const matchDisc =
      filtroDisciplina === "todas" || a.disciplinas.includes(filtroDisciplina)
    return matchSearch && matchDisc
  })

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Alumnos</h2>
        <button
          onClick={() => { setEditing(null); setShowForm(true) }}
          className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors"
        >
          + Nuevo alumno
        </button>
      </div>

      <div className="flex flex-wrap gap-3 mb-4">
        <input
          type="text"
          placeholder="Buscar por nombre..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-3 py-2 border border-slate-300 rounded-lg text-sm w-64 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
        />
        <select
          value={filtroDisciplina}
          onChange={(e) => setFiltroDisciplina(e.target.value)}
          className="px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
        >
          <option value="todas">Todas las disciplinas</option>
          {DISCIPLINAS.map((d) => (
            <option key={d.id} value={d.id}>{d.label}</option>
          ))}
        </select>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
              <th className="py-3 px-4">Nombre</th>
              <th className="py-3 px-4">Teléfono</th>
              <th className="py-3 px-4">Disciplinas</th>
              <th className="py-3 px-4">Estado</th>
              <th className="py-3 px-4">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filtrados.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-8 text-center text-sm text-slate-400">
                  No se encontraron alumnos
                </td>
              </tr>
            ) : (
              filtrados.map((a) => (
                <AlumnoCard key={a.id} alumno={a} onEdit={handleEdit} onDelete={handleDelete} />
              ))
            )}
          </tbody>
        </table>
      </div>

      {showForm && (
        <AlumnoForm
          alumno={editing}
          onClose={() => { setShowForm(false); setEditing(null) }}
          onSave={handleSave}
        />
      )}
    </div>
  )
}
