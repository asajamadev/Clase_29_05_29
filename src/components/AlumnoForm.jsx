import { useState, useEffect } from "react"
import { DISCIPLINAS, MESES } from "../constants"

export default function AlumnoForm({ alumno, onClose, onSave }) {
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    telefono: "",
    disciplinas: [],
    activo: true,
  })

  useEffect(() => {
    if (alumno) {
      setForm({
        nombre: alumno.nombre || "",
        email: alumno.email || "",
        telefono: alumno.telefono || "",
        disciplinas: alumno.disciplinas || [],
        activo: alumno.activo ?? true,
      })
    }
  }, [alumno])

  const toggleDisciplina = (id) => {
    setForm((prev) => ({
      ...prev,
      disciplinas: prev.disciplinas.includes(id)
        ? prev.disciplinas.filter((d) => d !== id)
        : [...prev.disciplinas, id],
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave({ ...form, fechaRegistro: alumno?.fechaRegistro || new Date().toISOString().split("T")[0] })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-5 border-b border-slate-200">
          <h3 className="text-lg font-semibold text-slate-800">
            {alumno ? "Editar alumno" : "Nuevo alumno"}
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 text-xl leading-none">&times;</button>
        </div>
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Nombre completo</label>
            <input
              type="text"
              required
              value={form.nombre}
              onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Teléfono</label>
              <input
                type="text"
                value={form.telefono}
                onChange={(e) => setForm({ ...form, telefono: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Disciplinas</label>
            <div className="flex flex-wrap gap-2">
              {DISCIPLINAS.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => toggleDisciplina(d.id)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-colors ${
                    form.disciplinas.includes(d.id)
                      ? "bg-indigo-100 border-indigo-300 text-indigo-700"
                      : "bg-white border-slate-300 text-slate-600 hover:border-slate-400"
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-slate-700">Activo</label>
            <input
              type="checkbox"
              checked={form.activo}
              onChange={(e) => setForm({ ...form, activo: e.target.checked })}
              className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
            />
          </div>
          <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors"
            >
              {alumno ? "Guardar cambios" : "Crear alumno"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
