import { useState, useEffect } from "react"
import Papa from "papaparse"
import { jsPDF } from "jspdf"
import "jspdf-autotable"
import { getAlumnos, getAsistencia, getPagos } from "../api/alumnos"
import { DISCIPLINA_MAP } from "../constants"

export default function Exportar() {
  const [data, setData] = useState({ alumnos: [], asistencia: [], pagos: [] })

  useEffect(() => {
    Promise.all([getAlumnos(), getAsistencia(), getPagos()]).then(
      ([alumnos, asistencia, pagos]) => setData({ alumnos, asistencia, pagos })
    )
  }, [])

  const exportCSV = () => {
    const rows = data.alumnos.map((a) => ({
      Nombre: a.nombre,
      Email: a.email,
      Teléfono: a.telefono,
      Disciplinas: a.disciplinas.map((d) => DISCIPLINA_MAP[d]?.label || d).join(" / "),
      Estado: a.activo ? "Activo" : "Inactivo",
      "Fecha registro": a.fechaRegistro,
    }))
    const csv = Papa.unparse(rows)
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    link.href = URL.createObjectURL(blob)
    link.download = "alumnos.csv"
    link.click()
    URL.revokeObjectURL(link.href)
  }

  const exportPDF = () => {
    const doc = new jsPDF()
    doc.setFontSize(16)
    doc.text("Reporte de Alumnos", 14, 20)
    doc.setFontSize(10)
    doc.text(`Generado: ${new Date().toLocaleDateString("es-ES")}`, 14, 28)

    const headers = [["Nombre", "Email", "Disciplinas", "Estado"]]
    const body = data.alumnos.map((a) => [
      a.nombre,
      a.email,
      a.disciplinas.map((d) => DISCIPLINA_MAP[d]?.label || d).join(", "),
      a.activo ? "Activo" : "Inactivo",
    ])

    doc.autoTable({ head: headers, body, startY: 34, theme: "grid", styles: { fontSize: 8 } })
    doc.save("reporte-alumnos.pdf")
  }

  const exportAsistenciaPDF = () => {
    const doc = new jsPDF()
    doc.setFontSize(16)
    doc.text("Reporte de Asistencia", 14, 20)
    doc.setFontSize(10)
    doc.text(`Generado: ${new Date().toLocaleDateString("es-ES")}`, 14, 28)

    const headers = [["Alumno", "Fecha", "Estado"]]
    const body = data.asistencia.map((r) => {
      const al = data.alumnos.find((a) => a.id === r.alumnoId)
      return [al?.nombre || "—", r.fecha, r.presente ? "Presente" : "Ausente"]
    })

    doc.autoTable({ head: headers, body, startY: 34, theme: "grid", styles: { fontSize: 8 } })
    doc.save("reporte-asistencia.pdf")
  }

  const totalActivos = data.alumnos.filter((a) => a.activo).length
  const totalInactivos = data.alumnos.filter((a) => !a.activo).length

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Exportar datos</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 text-center">
          <p className="text-sm font-medium text-slate-500">Total alumnos</p>
          <p className="text-3xl font-bold text-indigo-600 mt-1">{data.alumnos.length}</p>
          <p className="text-xs text-slate-400 mt-1">{totalActivos} activos · {totalInactivos} inactivos</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 text-center">
          <p className="text-sm font-medium text-slate-500">Registros asistencia</p>
          <p className="text-3xl font-bold text-emerald-600 mt-1">{data.asistencia.length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 text-center">
          <p className="text-sm font-medium text-slate-500">Pagos registrados</p>
          <p className="text-3xl font-bold text-amber-600 mt-1">{data.pagos.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
          <h3 className="text-sm font-semibold text-slate-600 mb-3">CSV - Alumnos</h3>
          <p className="text-xs text-slate-400 mb-4">
            Exportar lista completa de alumnos en formato CSV compatible con Excel.
          </p>
          <button
            onClick={exportCSV}
            className="w-full px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors"
          >
            Exportar CSV
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
          <h3 className="text-sm font-semibold text-slate-600 mb-3">PDF - Alumnos</h3>
          <p className="text-xs text-slate-400 mb-4">
            Generar reporte en PDF con la lista completa de alumnos.
          </p>
          <button
            onClick={exportPDF}
            className="w-full px-4 py-2 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors"
          >
            Exportar PDF
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
          <h3 className="text-sm font-semibold text-slate-600 mb-3">PDF - Asistencia</h3>
          <p className="text-xs text-slate-400 mb-4">
            Generar reporte en PDF con todos los registros de asistencia.
          </p>
          <button
            onClick={exportAsistenciaPDF}
            className="w-full px-4 py-2 text-sm font-medium text-white bg-amber-600 hover:bg-amber-700 rounded-lg transition-colors"
          >
            Exportar PDF
          </button>
        </div>
      </div>
    </div>
  )
}
