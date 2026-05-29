import { useState, useEffect } from "react"
import { getAlumnos, getPagos, savePago } from "../api/alumnos"
import { MESES } from "../constants"

const ANIO_ACTUAL = 2025

export default function Pagos() {
  const [alumnos, setAlumnos] = useState([])
  const [pagos, setPagos] = useState([])
  const [alumnoId, setAlumnoId] = useState("")
  const [mes, setMes] = useState(MESES[new Date().getMonth()])
  const [monto, setMonto] = useState("")
  const [pagado, setPagado] = useState(true)

  const load = () =>
    Promise.all([getAlumnos(), getPagos()]).then(([a, p]) => {
      setAlumnos(a)
      setPagos(p)
    })

  useEffect(() => { load() }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!alumnoId || !monto) return
    await savePago({
      alumnoId: Number(alumnoId),
      fecha: new Date().toISOString().split("T")[0],
      monto: Number(monto),
      mes,
      anio: ANIO_ACTUAL,
      pagado,
    })
    setAlumnoId("")
    setMonto("")
    setPagado(true)
    load()
  }

  const getPagoAlumno = (alumnoId, mes) =>
    pagos.find((p) => p.alumnoId === alumnoId && p.mes === mes && p.anio === ANIO_ACTUAL)

  const deudores = alumnos.filter((a) => {
    const pago = getPagoAlumno(a.id, MESES[new Date().getMonth()])
    return !pago || !pago.pagado
  })

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Pagos</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
          <h3 className="text-sm font-semibold text-slate-600 mb-4">Registrar pago</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Alumno</label>
              <select
                required
                value={alumnoId}
                onChange={(e) => setAlumnoId(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                <option value="">Seleccionar...</option>
                {alumnos.map((a) => (
                  <option key={a.id} value={a.id}>{a.nombre}</option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Mes</label>
                <select
                  value={mes}
                  onChange={(e) => setMes(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                >
                  {MESES.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Monto ($)</label>
                <input
                  type="number"
                  required
                  min="1"
                  value={monto}
                  onChange={(e) => setMonto(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="pagado"
                checked={pagado}
                onChange={(e) => setPagado(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              <label htmlFor="pagado" className="text-sm font-medium text-slate-700">Pagado</label>
            </div>
            <button
              type="submit"
              className="w-full px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors"
            >
              Registrar pago
            </button>
          </form>
        </div>

        <div>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
            <h3 className="text-sm font-semibold text-amber-800 mb-2">
              Deudores del mes ({deudores.length})
            </h3>
            {deudores.length === 0 ? (
              <p className="text-xs text-amber-600">Todos los alumnos están al día.</p>
            ) : (
              <ul className="space-y-1">
                {deudores.map((a) => (
                  <li key={a.id} className="text-xs text-amber-700 flex justify-between">
                    <span>{a.nombre}</span>
                    <span className="font-medium">${getPagoAlumno(a.id, MESES[new Date().getMonth()])?.monto || "—"}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <h3 className="text-sm font-semibold text-slate-600 p-4 border-b border-slate-100">
              Historial de pagos
            </h3>
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  <th className="py-2 px-4">Alumno</th>
                  <th className="py-2 px-4">Mes</th>
                  <th className="py-2 px-4">Monto</th>
                  <th className="py-2 px-4 text-center">Estado</th>
                </tr>
              </thead>
              <tbody>
                {pagos.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-6 text-center text-sm text-slate-400">Sin pagos registrados</td>
                  </tr>
                ) : (
                  pagos.map((p) => {
                    const al = alumnos.find((a) => a.id === p.alumnoId)
                    return (
                      <tr key={p.id} className="border-b border-slate-100 text-sm">
                        <td className="py-2 px-4 text-slate-700">{al?.nombre || "—"}</td>
                        <td className="py-2 px-4 text-slate-600">{p.mes} {p.anio}</td>
                        <td className="py-2 px-4 text-slate-700">${p.monto}</td>
                        <td className="py-2 px-4 text-center">
                          <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
                            p.pagado ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
                          }`}>
                            {p.pagado ? "Pagado" : "Pendiente"}
                          </span>
                        </td>
                      </tr>
                    )
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
