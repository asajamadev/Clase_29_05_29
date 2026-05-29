import { useState, useEffect } from "react"
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts"
import { getAlumnos, getAsistencia, getPagos } from "../api/alumnos"
import { DISCIPLINAS } from "../constants"

const COLORS = ["#6366f1", "#8b5cf6", "#f59e0b"]

export default function Dashboard() {
  const [alumnos, setAlumnos] = useState([])
  const [asistencia, setAsistencia] = useState([])
  const [pagos, setPagos] = useState([])

  useEffect(() => {
    Promise.all([getAlumnos(), getAsistencia(), getPagos()]).then(
      ([a, as, p]) => {
        setAlumnos(a)
        setAsistencia(as)
        setPagos(p)
      }
    )
  }, [])

  const totalAlumnos = alumnos.filter((a) => a.activo).length
  const totalInactivos = alumnos.filter((a) => !a.activo).length

  const porDisciplina = DISCIPLINAS.map((d) => ({
    name: d.label,
    value: alumnos.filter((a) => a.activo && a.disciplinas.includes(d.id)).length,
  }))

  const mesActual = new Date().toLocaleString("es-ES", { month: "long" })
  const mesActualCap = mesActual.charAt(0).toUpperCase() + mesActual.slice(1)
  const anioActual = 2025
  const pagosMes = pagos.filter((p) => p.mes === mesActualCap && p.anio === anioActual)
  const ingresosMes = pagosMes.filter((p) => p.pagado).reduce((s, p) => s + p.monto, 0)
  const deudoresMes = pagosMes.filter((p) => !p.pagado).length

  const asistencias = asistencia.filter(
    (r) => r.fecha.startsWith("2025-05")
  )
  const presentes = asistencias.filter((r) => r.presente).length
  const totalRegistros = asistencias.length
  const pctAsistencia = totalRegistros ? Math.round((presentes / totalRegistros) * 100) : 0

  const ingresosPorMes = DISCIPLINAS.map((d) => ({
    name: d.label,
    ingresos: pagos
      .filter((p) => {
        const al = alumnos.find((a) => a.id === p.alumnoId)
        return al && al.disciplinas.includes(d.id) && p.pagado && p.mes === mesActualCap && p.anio === anioActual
      })
      .reduce((s, p) => s + p.monto, 0),
  }))

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        <Card title="Alumnos activos" value={totalAlumnos} color="text-indigo-600" />
        <Card title="Alumnos inactivos" value={totalInactivos} color="text-slate-500" />
        <Card title="Ingresos del mes" value={`$${ingresosMes}`} color="text-emerald-600" />
        <Card title="Asistencia mensual" value={`${pctAsistencia}%`} color="text-amber-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h3 className="text-sm font-semibold text-slate-600 mb-4">Alumnos por disciplina</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={porDisciplina}>
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value" fill="#6366f1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h3 className="text-sm font-semibold text-slate-600 mb-4">Distribución de alumnos</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={porDisciplina} cx="50%" cy="50%" innerRadius={60} outerRadius={90} dataKey="value" label>
                {porDisciplina.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

function Card({ title, value, color }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
      <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">{title}</p>
      <p className={`text-3xl font-bold mt-1 ${color}`}>{value}</p>
    </div>
  )
}
