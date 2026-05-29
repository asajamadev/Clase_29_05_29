export const DISCIPLINAS = [
  { id: "yoga", label: "Yoga", color: "bg-emerald-100 text-emerald-800" },
  { id: "biodecodificacion", label: "Biodecodificación", color: "bg-violet-100 text-violet-800" },
  { id: "biomagnetismo", label: "Biomagnetismo", color: "bg-amber-100 text-amber-800" },
]

export const DISCIPLINA_MAP = Object.fromEntries(DISCIPLINAS.map((d) => [d.id, d]))

export const MESES = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
]

export const TABS = [
  { id: "dashboard", label: "Dashboard", icon: "📊" },
  { id: "alumnos", label: "Alumnos", icon: "👥" },
  { id: "asistencia", label: "Asistencia", icon: "✅" },
  { id: "pagos", label: "Pagos", icon: "💰" },
  { id: "exportar", label: "Exportar", icon: "📤" },
]
