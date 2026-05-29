import { useState, useEffect } from "react"
import { getAlumnos, getAsistencia, saveAsistencia } from "../api/alumnos"

export default function Asistencia() {
  const [alumnos, setAlumnos] = useState([])
  const [asistencia, setAsistencia] = useState([])
  const [fecha, setFecha] = useState(new Date().toISOString().split("T")[0])
  const [loading, setLoading] = useState(false)

  const load = () =>
    Promise.all([getAlumnos(), getAsistencia()]).then(([a, as]) => {
      setAlumnos(a.filter((al) => al.activo))
      setAsistencia(as)
    })

  useEffect(() => { load() }, [])

  const getEstado = (alumnoId) => {
    const reg = asistencia.find(
      (r) => r.alumnoId === alumnoId && r.fecha === fecha
    )
    if (reg === undefined) return null
    return reg.presente
  }

  const toggleAsistencia = async (alumnoId) => {
    setLoading(true)
    const actual = getEstado(alumnoId)
    const nuevoEstado = actual === null ? true : !actual
    await saveAsistencia({ alumnoId, fecha, presente: nuevoEstado })
    await load()
    setLoading(false)
  }

  const presentes = alumnos.filter((a) => getEstado(a.id) === true).length
  const ausentes = alumnos.filter((a) => getEstado(a.id) === false).length
  const sinRegistro = alumnos.filter((a) => getEstado(a.id) === null).length

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Asistencia</h2>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 mb-6">
        <label className="block text-sm font-medium text-slate-700 mb-2">Seleccionar fecha</label>
        <input
          type="date"
          value={fecha}
          onChange={(e) => setFecha(e.target.value)}
          className="px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
        />
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-emerald-700">{presentes}</p>
          <p className="text-xs text-emerald-600 font-medium">Presentes</p>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-red-700">{ausentes}</p>
          <p className="text-xs text-red-600 font-medium">Ausentes</p>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-slate-700">{sinRegistro}</p>
          <p className="text-xs text-slate-600 font-medium">Sin registro</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
              <th className="py-3 px-4">Alumno</th>
              <th className="py-3 px-4">Disciplinas</th>
              <th className="py-3 px-4 text-center">Estado</th>
              <th className="py-3 px-4 text-center">Acción</th>
            </tr>
          </thead>
          <tbody>
            {alumnos.map((a) => {
              const estado = getEstado(a.id)
              return (
                <tr key={a.id} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="py-3 px-4 font-medium text-slate-800">{a.nombre}</td>
                  <td className="py-3 px-4 text-xs text-slate-500">
                    {a.disciplinas.join(", ")}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {estado === null ? (
                      <span className="text-xs text-slate-400">—</span>
                    ) : estado ? (
                      <span className="inline-block px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">
                        Presente
                      </span>
                    ) : (
                      <span className="inline-block px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-700">
                        Ausente
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={() => toggleAsistencia(a.id)}
                      disabled={loading}
                      className="px-3 py-1 text-xs font-medium rounded-md transition-colors disabled:opacity-50 data-[presente=true]:bg-red-100 data-[presente=true]:text-red-700 data-[presente=false]:bg-emerald-100 data-[presente=false]:text-emerald-700"
                      data-presente={estado === false}
                    >
                      {estado === null
                        ? "Marcar presente"
                        : estado
                          ? "Marcar ausente"
                          : "Marcar presente"}
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
